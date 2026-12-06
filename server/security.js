const crypto = require("node:crypto");

const production = process.env.NODE_ENV === "production";
const mongoOptions = production ? { tls: true, tlsInsecure: false } : {};
const development = !production && process.env.ENABLE_DEV_AUTH_CODES === "true";

function validateEnvironment() {
  if (!production) return;
  const required = ["MONGO_URI", "SESSION_SECRET", "APP_BASE_URL", "ADMIN_EMAIL", "ADMIN_PASSWORD_HASH"];
  const missing = required.filter((key) => !process.env[key]?.trim());
  if (missing.length) throw new Error(`Missing production settings: ${missing.join(", ")}`);
  if (process.env.SESSION_SECRET.length < 32 || /change|your|example|myfarms_dev/i.test(process.env.SESSION_SECRET)) {
    throw new Error("SESSION_SECRET must be a randomly generated production secret");
  }
  const mongoUri = process.env.MONGO_URI;
  const mongoParams = new URLSearchParams(mongoUri.split("?")[1]);
  for (const [key, value] of mongoParams) {
    if ((/^(tlsinsecure|tlsallowinvalidcertificates|tlsallowinvalidhostnames)$/i.test(key) && value !== "false") ||
        (/^(tls|ssl)$/i.test(key) && value !== "true")) {
      throw new Error("MONGO_URI cannot disable TLS or certificate verification in production");
    }
  }
  let base;
  try { base = new URL(process.env.APP_BASE_URL); } catch { throw new Error("APP_BASE_URL must be an HTTPS origin"); }
  if (base.protocol !== "https:" || base.origin !== process.env.APP_BASE_URL.replace(/\/$/, "")) {
    throw new Error("APP_BASE_URL must be an HTTPS origin");
  }
  if (!/^\$2[aby]\$(1[0-5])\$[./A-Za-z0-9]{53}$/.test(process.env.ADMIN_PASSWORD_HASH)) {
    throw new Error("ADMIN_PASSWORD_HASH must be a bcrypt hash with cost between 10 and 15");
  }
}

const sessionSecret = process.env.SESSION_SECRET || crypto.randomBytes(32).toString("hex");
const appOrigin = (process.env.APP_BASE_URL || (!production ? `http://localhost:${process.env.PORT || 3000}` : "")).replace(/\/$/, "");
const allowedOrigins = new Set([
  appOrigin,
  ...String(process.env.CORS_ALLOWED_ORIGINS || "").split(",").map((origin) => origin.trim()),
  ...(!production ? ["http://localhost:5173", "http://localhost:3000"] : [])
].filter(Boolean));
for (const origin of allowedOrigins) {
  let parsed;
  try { parsed = new URL(origin); } catch { throw new Error("Configure CORS using exact origins"); }
  if (parsed.origin !== origin || !["http:", "https:"].includes(parsed.protocol) ||
      (production && parsed.protocol !== "https:")) {
    throw new Error("Configure CORS using exact origins, HTTPS in production");
  }
}

function browserPolicy(req, res, next) {
  const origin = req.get("Origin");
  const adminRequest = /^\/admin(?:\/|$)/i.test(req.path);
  const allowed = origin && (adminRequest ? origin === appOrigin : allowedOrigins.has(origin));
  res.vary("Origin");
  res.set("Cache-Control", "no-store");
  if (allowed) {
    res.set("Access-Control-Allow-Origin", origin);
    res.set("Access-Control-Allow-Credentials", "true");
  }
  const modifying = !["GET", "HEAD", "OPTIONS"].includes(req.method);
  if ((origin && !allowed) || (!origin && modifying && ["cross-site", "same-site"].includes(req.get("Sec-Fetch-Site")))) {
    return res.status(403).json({ error: "Request origin is not allowed" });
  }
  if (req.method === "OPTIONS") {
    res.set("Access-Control-Allow-Headers", "Content-Type");
    res.set("Access-Control-Allow-Methods", "GET,HEAD,POST,PUT,PATCH,DELETE,OPTIONS");
    return res.sendStatus(204);
  }
  next();
}

function headers(_req, res, next) {
  res.set({
    "Content-Security-Policy": [
      "default-src 'self'", "base-uri 'none'", "object-src 'none'", "frame-ancestors 'none'",
      "form-action 'self'", "script-src 'self' 'wasm-unsafe-eval' https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.18 https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.18/",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' https: data: blob:",
      "connect-src 'self' https://cdn.jsdelivr.net https://storage.googleapis.com",
      "worker-src 'self' blob:", "media-src 'self' blob:"
    ].join("; "),
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "no-referrer",
    "Permissions-Policy": "camera=(self), microphone=(self), geolocation=()"
  });
  if (production) res.set("Strict-Transport-Security", "max-age=31536000");
  next();
}

function rateLimit({ max, windowMs, key: identify }) {
  const buckets = new Map();
  const sweep = setInterval(() => {
    const now = Date.now();
    for (const [key, bucket] of buckets) {
      if (bucket.until <= now) buckets.delete(key);
    }
  }, windowMs);
  sweep.unref();
  return (req, res, next) => {
    const now = Date.now();
    // Group native IPv6 clients by /64. Node supplies normalized socket addresses.
    const address = req.ip.toLowerCase().replace(/^::ffff:(?=\d+\.)/, "");
    const [left, right] = address.split("::");
    const leading = left.split(":").filter(Boolean);
    const trailing = right?.split(":").filter(Boolean) || [];
    const ipKey = address.includes(":")
      ? [...leading, ...Array(Math.max(0, 8 - leading.length - trailing.length)).fill("0"), ...trailing]
        .slice(0, 4).map((part) => Number.parseInt(part, 16)).join(":")
      : address;
    const key = identify ? identify(req) : ipKey;
    if (!key) return next();
    let bucket = buckets.get(key);
    if (!bucket || bucket.until <= now) {
      if (!bucket && buckets.size >= 20000) return res.sendStatus(503);
      bucket = { count: 0, until: now + windowMs };
      buckets.set(key, bucket);
    }
    if (++bucket.count > max) {
      res.set("Retry-After", String(Math.ceil((bucket.until - now) / 1000)));
      return res.status(429).json({ error: "Too many requests. Try again later." });
    }
    next();
  };
}

function passwordAllowed(password) {
  return password.length >= 12 && Buffer.byteLength(password, "utf8") <= 72;
}

function regenerateSession(req, field, value) {
  const previous = { user: req.session.user, admin: req.session.admin };
  return new Promise((resolve, reject) => {
    req.session.regenerate((err) => {
      if (err) return reject(err);
      const now = Date.now();
      Object.assign(req.session, previous, { [field]: value, lastActivityAt: now, signedInAt: now });
      req.session.save((saveError) => saveError ? reject(saveError) : resolve());
    });
  });
}

module.exports = {
  production, development, mongoOptions, sessionSecret, validateEnvironment, browserPolicy, headers,
  rateLimit, passwordAllowed, regenerateSession
};
