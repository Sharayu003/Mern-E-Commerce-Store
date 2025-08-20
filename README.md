# MERN E-Commerce (Starter)

A minimal, production-ready **MERN** starter for an e-commerce store with:
- **JWT auth** (register/login)
- **Products API** (list/detail/create)
- **Orders API** (create + view my orders)
- **React client** with login/register, product listing, cart, and checkout

## Tech
- **Backend:** Node.js, Express.js, MongoDB (Mongoose), JWT, bcrypt, CORS, dotenv
- **Frontend:** React + Vite + React Router
- **Auth:** HTTP-only JWT (via Authorization header in this starter for simplicity)

## Quick Start

### 1) Backend
```bash
cd server
cp ../.env.example .env        # update values
npm install
npm run dev
```
Server starts on **http://localhost:5000**

### 2) Frontend
```bash
cd client
npm install
npm run dev
```
Client starts on **http://localhost:5173** and uses `VITE_API_URL` to call server.

### .env (server)
See `.env.example` at project root:
```
MONGODB_URI=mongodb://localhost:27017/mern_ecommerce
JWT_SECRET=changeme-super-secret
PORT=5000
CLIENT_URL=http://localhost:5173
```
> If you deploy, be sure to set **strong** secrets and correct origins.

### API Summary
- `POST /api/auth/register` – body: `{ name, email, password }`
- `POST /api/auth/login` – body: `{ email, password }`
- `GET  /api/auth/me` – header: `Authorization: Bearer <token>`
- `GET  /api/products` – list products
- `GET  /api/products/:id` – get product
- `POST /api/products` – create product (auth)
- `POST /api/orders` – create order (auth)
- `GET  /api/orders/my` – my orders (auth)

### Notes
- This is a **starter**: simple flows, no payment integration; add Stripe later.
- For demo, any logged-in user can create products. In production add roles/permissions.
- Client persists auth token in `localStorage` for simplicity.
