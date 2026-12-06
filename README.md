# My Farms Platform

Responsive farm-to-home e-commerce platform for fresh produce, dairy, meat, oil, customer support, and admin operations.

## Features

### Customer Storefront
- Product catalogue with categories for Fruits, Vegetables, Dairy, Meat, and Oil.
- Product images served from local resources or uploaded/admin-managed image paths.
- Product variants, including variant-specific pricing and stock.
- Product search, category filters, featured products, sorting, and signature produce showcase.
- Product preview drawer with image, price, stock, description, variants, and add-to-cart flow.
- Cart with quantity controls and stock-aware add-to-cart behavior.
- Mobile-optimized layout with compact shop controls and a circular Farm Assistant launcher.

### Accounts & Auth
- Customer signup/login with email and password.
- Gmail/Yahoo customer email validation.
- Email verification with 6-digit code before account activation.
- Forgot password and reset password flow.
- Session authentication with Mongo-backed session storage and idle timeout.
- Profile edit with verified email lock and mobile number update.
- Customer account deletion.

### Checkout & Orders
- Protected checkout for logged-in customers.
- Payment methods: `COD` and `PICKUP`.
- Delivery address required for COD orders; pickup uses store pickup address.
- Tip support.
- Promo code validation and discount calculation.
- Tax calculation.
- Wallet coin redemption and order-based coin earning.
- Order persistence in MongoDB.
- Order status history visible in customer account.
- Reorder from previous orders.
- Voice-command order placement includes a visible secondary confirmation step above the checkout modal.

### Wallet & Promotions
- Wallet coins balance and transaction history.
- Earn coins from eligible orders.
- Redeem wallet coins for checkout discount.
- Admin-created promo codes with discount percent, minimum order value, max uses, expiry, active flag, and homepage visibility.
- Live homepage promo carousel.

### Farm Assistant
- Voice commands for product search, add/remove cart items, checkout, order status, wallet, dashboard, profile, complaints, scrolling, and order placement confirmation.
- Gesture mode using MediaPipe Gesture Recognizer.
- Finger cursor for product targeting on screen.
- Hold over product to add to cart.
- Gesture commands for scroll down/up, remove latest cart item, checkout, and selected product add.
- Gesture mode can keep running while the assistant panel is closed; the launcher shows active red status.

### Freshness Lens
- Camera or uploaded-image freshness check.
- Roboflow-backed model inference with endpoint fallback.
- Preferred model: `fruits-fresh-and-rotten-rkl2w/1`.
- Supports serverless/object-detection style Roboflow responses and nested prediction payloads.
- Local visual estimate fallback when model inference is temporarily unavailable.
- Development diagnostic endpoint: `/api/freshness/config`.

### Customer Support
- Customers can report order issues by order number.
- Optional proof image upload for complaints.
- Customer complaint history with status, support reply, uploaded proof, and timeline.
- Admin complaint inbox with status filter, reply, and close-ticket flow.
- Complaint creation and closure emails.

### Admin Portal
- Owner login uses a bcrypt hash from the environment. Employee logins use bcrypt hashes in MongoDB.
- Dashboard KPIs: today's sales, total orders, total sales, low stock count.
- Order trend chart with filters.
- Top products and low-stock product lists.
- Order management with filters by date, status, and category.
- Status updates: `OUT_FOR_DELIVERY`, `ORDER_READY_FOR_PICKUP`, `DELIVERED`, `CANCELED`.
- Customer email notifications for order status updates and cancellations.
- New order alerts in admin UI.
- Product management: create, edit, delete, image upload, descriptions, featured flag, signature showcase flag, stock, and variants.
- Stock control for base products and variant products.
- Promo code management.
- Complaint management.

## Tech

- Node.js + Express
- MongoDB + Mongoose
- React + Vite frontend
- Session auth with `express-session` and `connect-mongo`
- Password hashing with `bcryptjs`
- Email with Nodemailer SMTP or Brevo API
- Image upload with Multer, local resources, and optional Cloudinary
- Roboflow freshness inference
- MediaPipe Gesture Recognizer loaded in-browser for gesture controls
- Render deployment via `render.yaml`

## Run Locally

1. Install dependencies:
   `npm install`
2. Create `.env` from `.env.example` and configure at least:
   - `MONGO_URI`
   - `SESSION_SECRET`
   - `ADMIN_EMAIL`
   - `ADMIN_PASSWORD_HASH`
3. Ensure MongoDB is running locally or use MongoDB Atlas.
4. Build frontend:
   `npm run build:client`
5. Start app:
   `npm start`
6. Open:
   `http://localhost:3000`

## Frontend Dev

- Run backend API:
  `npm run dev`
- Run React dev server:
  `npm run client:dev`
- Open Vite dev app:
  `http://localhost:5173`

The Vite dev server proxies `/api` and `/resources` to `http://localhost:3000`.

## Admin Portal

- Admin page:
  `http://localhost:3000/admin.html`
- Required `.env` values:
  - `ADMIN_EMAIL`
  - `ADMIN_PASSWORD_HASH`

## Environment Variables

Core:
- `PORT`
- `MONGO_URI`
- `APP_BASE_URL`
- `SESSION_SECRET`
- `SESSION_IDLE_MS`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD_HASH`
- `OWNER_EMAIL`

Email:
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`
- `SMTP_SECURE`
- `BREVO_API_KEY`
- `MAIL_FROM`
- `EMAIL_LOGO_URL`

Uploads:
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

Freshness Lens:
- `ROBOFLOW_API_KEY`
- `ROBOFLOW_FRESHNESS_MODEL`
- `ROBOFLOW_API_URL`

Recommended Roboflow values:
```env
ROBOFLOW_FRESHNESS_MODEL=fruits-fresh-and-rotten-rkl2w/1
ROBOFLOW_API_URL=https://serverless.roboflow.com
```

## MongoDB Collections

Use MongoDB Compass with `MONGO_URI`.

Main collections:
- `users`
- `products`
- `orders`
- `dailyordersummaries`
- `promocodes`
- `wallettransactions`
- `complaints`
- `sessions`

## Order retention and dashboard history

Orders are retained for 90 days. Cleanup moves each expired batch into daily totals by UTC date and order status, then removes the source orders in the same MongoDB transaction. The summary stores order counts and amounts in paise with no customer details or original order IDs. Summary records have no automatic expiry. A standalone MongoDB server keeps expired orders because it cannot archive and delete them atomically.

The dashboard combines recent orders and daily summaries for counts, sales amounts, and the order trend. Status and date filters apply to both sources. Canceled orders are excluded from dashboard counts, sales, trends, and top products. Top products use the item details from recent orders. Orders deleted before the summary was introduced are absent from the historical totals.

Complaints and MongoDB complaint proof images are retained for 180 days.

## Deployment

Render config is in `render.yaml`.

Build command:
`npm ci && npm run build:client`

Start command:
`npm start`

Health check:
`/api/health`

After changing Render environment variables, manually redeploy or wait for auto-deploy.

## Notes

- Without an email provider, set `ENABLE_DEV_AUTH_CODES=true` for local testing. Production requires SMTP or Brevo and suppresses development tokens and codes.
- Freshness Lens needs `ROBOFLOW_API_KEY`; otherwise it falls back to a local estimate.
- Camera-based features require HTTPS or localhost browser access.
- The server serves the React build from `client/dist` when present; otherwise it falls back to `public/index.html`.

## Security configuration

- Use Node.js 22 or newer. Set `ADMIN_PASSWORD_HASH` to a bcrypt hash of a unique owner password with factor 12. Generate the hash locally using `bcryptjs` and a hidden prompt or standard input. Store only the hash in Render. Remove the old `ADMIN_PASSWORD` setting and rotate the password if it was reused or emailed. Employee credentials are no longer sent in welcome emails.
- Generate a fresh `SESSION_SECRET` with `openssl rand -hex 32` and store it in the host's secret settings. Rotation signs everyone out. Pending email verification codes issued before the HMAC change must be resent.
- Set `APP_BASE_URL` to the public HTTPS origin. Use `TRUST_PROXY_HOPS=1` only when the app is reached through one trusted proxy that sets forwarded headers. Keep `SESSION_COOKIE_SAMESITE=lax` for the web storefront. For the Android WebView, configure the exact native origin (normally `https://localhost`) in `CORS_ALLOWED_ORIGINS` and verify whether `SESSION_COOKIE_SAMESITE=none` is required on supported devices. Cross-site cookie policies may still affect native sign-in.
- Use a dedicated MongoDB user scoped to the application database, with the permissions needed for its collections and indexes. Restrict database network access to the app's egress and use encrypted backups. Production database connections require certificate-verified TLS and customer order writes require a replica set, such as Atlas. Confirm these settings at the database host.
- Set `ADMIN_PAGE_PATH` to an unused top-level `.html` path if you want to move the admin sign-in page. Access to administrative APIs depends on server-side permissions. An edge access policy or VPN can further restrict the console if the deployment calls for it.
- New employee photos and complaint proofs are stored privately in MongoDB. Migrate older Cloudinary complaint and employee images to private storage and revoke the original public URLs. Review employee-data collection and retention, particularly Aadhaar and date of birth.
- Never put a key or password in a `VITE_*` variable. Values used by the client are public in the web and Android bundles. Use secret settings on the deployment host for SMTP, Brevo, Cloudinary, Roboflow, and database credentials.
- Rate limits run per server process. Use a shared datastore or an edge rate limiter before scaling horizontally. Test customer sign-in and recovery, native WebView cookies, admin roles, photo access, and MediaPipe after a staging deployment.
