# Ifeco Luxe — Premium Skincare E-Commerce

A full-stack MERN e-commerce site built for Ifeco Luxe: React 18 + Vite + Tailwind on the
frontend, Node/Express/MongoDB on the backend, with JWT authentication, cart, wishlist,
checkout, order management, coupons, and a basic admin panel.

## Project Structure

```
ifeco-luxe/
├── backend/            Express + MongoDB API
│   ├── src/
│   │   ├── config/      DB connection
│   │   ├── controllers/ Route handlers
│   │   ├── data/         products.js — seed catalogue
│   │   ├── middleware/  auth, error handling, validation
│   │   ├── models/       Mongoose schemas
│   │   ├── routes/       Express routers
│   │   ├── utils/        JWT helpers
│   │   ├── app.js        Express app config
│   │   └── seed.js       Database seed script
│   └── server.js
└── frontend/           React + Vite + Tailwind SPA
    ├── public/images/products/   Product photography (cream-1.jpg … cream-33.jpg)
    └── src/
        ├── api/          Axios API modules
        ├── context/      Auth / Cart / Wishlist providers
        ├── components/   Layout, UI, product components
        ├── pages/         Every route in the app (see below)
        └── data/          Static blog content
```

## Getting Started

### 1. Backend

```bash
cd backend
cp .env.example .env      # then edit MONGO_URI and JWT_SECRET
npm install
npm run seed               # populates products, a demo admin, and a demo coupon
npm run dev                 # starts the API on http://localhost:5000
```

Demo admin login (created by the seed script):
- Email: `admin@ifecoluxe.com`
- Password: `Admin@12345`

Demo coupon: `WELCOME10` (10% off orders over ₦10,000)

You'll need a MongoDB instance — either local (`mongodb://127.0.0.1:27017/ifeco-luxe`) or a
free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster. Paste the connection string into
`MONGO_URI` in `backend/.env`.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev                 # starts on http://localhost:5173
```

The Vite dev server proxies `/api` to `http://localhost:5000`, so run the backend first.

### 3. Build for production

```bash
cd frontend && npm run build     # outputs to frontend/dist
cd backend && npm start           # run the API with NODE_ENV=production
```

## What's fully wired end-to-end

- **Auth** — register, login, logout, forgot/reset password, protected routes, JWT in
  httpOnly cookie + Authorization header, guest cart/wishlist that merges once signed in.
- **Catalogue** — filtering, sorting, search, pagination, related products, reviews.
- **Cart & Checkout** — guest and signed-in carts, coupon codes, tax + shipping calculation,
  order creation, simulated payment step, order confirmation.
- **Account** — dashboard, order history with status tracker, profile editing, saved
  addresses.
- **Admin** — dashboard analytics, product list/delete, order status updates, customer list,
  coupon management. (Product create/edit forms are a natural next step — the backend routes
  already support full CRUD via `POST/PUT /api/products`.)

## Notes on the payment step

`Payment.jsx` simulates a successful charge so the full order flow (checkout → payment →
confirmation → order history) works without any external account. The backend order routes
are structured so a real gateway (Paystack, Flutterwave, Stripe) can be dropped in by
replacing the `setTimeout` simulation with a real API call before hitting
`PUT /api/orders/:id/pay`.

## Image placement

Per the brief:
- `cream-33.jpg` — Home page hero only.
- `cream-17.jpg` — dedicated "Everyday Ritual" promo section on Home.
- `cream-3.jpg` — dedicated "Five Minutes, Twice a Day" promo section on Home.
- All other images are distributed across product photography, category tiles, and the
  About/Blog pages.

## Environment variables

See `backend/.env.example` for the full list. At minimum you need `MONGO_URI` and
`JWT_SECRET` to run the API.
