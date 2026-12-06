const ADMIN_PERMISSIONS = [
  { key: "alerts", label: "New Order Alerts" },
  { key: "dashboard", label: "Dashboard" },
  { key: "promos", label: "Promo Management" },
  { key: "products", label: "Product Management" },
  { key: "stock", label: "Stock Control" },
  { key: "inventory_alerts", label: "Inventory Alerts" },
  { key: "orders", label: "Orders" },
  {
    key: "delivery_assign", label: "Delivery Assignment",
    allowedRoles: ["Inventory Associate", "Operations Manager", "Admin Assistant"]
  },
  {
    key: "delivery_supervisor", label: "Delivery Supervisor Dashboard",
    allowedRoles: ["Inventory Associate", "Operations Manager"]
  },
  { key: "delivery_agent", label: "Delivery Agent Portal", allowedRoles: ["Delivery Associate"] },
  { key: "complaints", label: "Customer Complaints" },
  { key: "administration", label: "Administration" }
];

const ADMIN_PERMISSION_KEYS = ADMIN_PERMISSIONS.map((permission) => permission.key);

function isPermissionAllowedForRole(permission, role) {
  const allowedRoles = ADMIN_PERMISSIONS.find(({ key }) => key === permission)?.allowedRoles;
  return !allowedRoles || allowedRoles.includes(String(role || "").trim());
}

function normalizeAdminPermissions(value) {
  const raw = Array.isArray(value) ? value : String(value || "").split(",");
  return [...new Set(raw.filter((permission) => ADMIN_PERMISSION_KEYS.includes(permission)))];
}

function permissionsForRole(value, role) {
  return normalizeAdminPermissions(value).filter((permission) => isPermissionAllowedForRole(permission, role));
}

function requireAdmin(req, res, next) {
  if (!req.session.admin) {
    return res.status(401).json({ error: "Admin authentication required" });
  }
  next();
}

function requireOwner(req, res, next) {
  if (!req.session.admin) return res.status(401).json({ error: "Admin authentication required" });
  if (!req.session.admin.isOwner) return res.status(403).json({ error: "Owner access required" });
  next();
}

function hasAdminPermission(admin, permission) {
  if (!permission) return true;
  if (admin?.isOwner) return true;
  return Array.isArray(admin?.permissions) && admin.permissions.includes(permission);
}

function requireAdminPermission(permission) {
  return requireAnyAdminPermission([permission]);
}

function requireAnyAdminPermission(permissions) {
  return (req, res, next) => {
    if (!req.session.admin) {
      return res.status(401).json({ error: "Admin authentication required" });
    }
    if (permissions.some((permission) => hasAdminPermission(req.session.admin, permission))) {
      return next();
    }
    return res.status(403).json({ error: "You do not have access to this admin feature" });
  };
}

module.exports = {
  ADMIN_PERMISSIONS,
  ADMIN_PERMISSION_KEYS,
  isPermissionAllowedForRole,
  normalizeAdminPermissions,
  permissionsForRole,
  hasAdminPermission,
  requireAdmin,
  requireOwner,
  requireAdminPermission,
  requireAnyAdminPermission
};
