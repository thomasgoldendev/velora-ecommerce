![Velora Banner](./public/velora-thumbnail.png)

# Velora

A fullstack e-commerce platform built with **Go (Gin)** and **React (Vite)**, supporting customer storefronts, Midtrans payments, shipping calculation, automated notifications, and an admin management dashboard.

## Features

- **Authentication & Security:** JWT access/refresh tokens, OTP email verification, Google OAuth2, API key middleware, rate limiting, and role-based access control (`customer`, `admin`).
- **Storefront & Catalog:** Product search and filtering (category, price, rating), banners, product reviews & ratings, persistent shopping cart, and voucher/discount codes.
- **Checkout & Fulfillment:** Midtrans payment gateway + webhook processing, shipping cost calculation, shipment tracking, and downloadable PDF invoices & shipping labels.
- **Admin Dashboard:** Sales analytics and revenue charts, plus full CRUD management for products, categories, orders, vouchers, banners, users, and broadcast notifications.
- **Background Automation:** Scheduled cron jobs for payment synchronization and automated email/in-app order notifications.

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 18, Vite 6, React Router v7, Tailwind CSS, Radix UI / ShadCN UI, Zustand, TanStack Query, React Hook Form + Zod, Axios, Recharts |
| **Backend** | Go 1.23 (Gin), GORM, MySQL, Redis, JWT, Google OAuth2, Midtrans, Cloudinary, Gomail, Cron (`robfig/cron`) |
| **Infrastructure** | Docker & Docker Compose, Traefik / Nginx, GitHub Actions |

## Project Structure

```text
.
├── client/                  # React SPA (Vite + Tailwind + ShadCN UI)
│   ├── public/              # Static assets, Velora logos & favicon
│   └── src/
│       ├── components/      # UI primitives, public/customer/admin modules
│       ├── hooks/           # TanStack Query & form hooks
│       ├── pages/           # Storefront, checkout, invoice, customer & admin pages
│       ├── services/        # Axios API clients & token refresh interceptors
│       └── store/           # Zustand state stores
├── server/                  # Go REST API (Clean layered architecture)
│   ├── cmd/main.go          # Application entry point
│   ├── internal/
│   │   ├── config/          # MySQL, Redis, Cloudinary, Midtrans, OAuth, SMTP
│   │   ├── cron/            # Scheduled background jobs
│   │   ├── dto/             # Request/response DTOs
│   │   ├── handlers/        # HTTP controllers
│   │   ├── middleware/      # Auth, CORS, API key, rate limiting, logging
│   │   ├── models/          # GORM models
│   │   ├── repositories/    # Database access layer
│   │   ├── routes/          # Feature route groups
│   │   ├── seeders/         # Initial database seeders
│   │   └── services/        # Core business logic
│   ├── Dockerfile
│   └── docker-compose.yml
└── .github/workflows/       # Automated VPS deployment pipeline
```

## API Overview

| Prefix | Scope |
| --- | --- |
| `/api/auth` | Login, logout, registration, OTP verification, token refresh, Google OAuth |
| `/api/product` | Product search, filtering, slug lookup, and admin CRUD |
| `/api/categories` | Category listing and admin management |
| `/api/cart` | User cart CRUD and cart clearing |
| `/api/orders` | Order checkout, shipping cost estimation, shipment management |
| `/api/payments` | Payment history and Midtrans webhook notifications |
| `/api/profile`, `/api/addresses` | User profile, avatar uploads, and shipping addresses |
| `/api/reviews` | Product reviews and ratings |
| `/api/vouchers`, `/api/banners` | Discount vouchers and promotional banners |
| `/api/locations` | Provinces, cities, districts, subdistricts, and postal codes |
| `/api/notifications` | In-app notifications, read status, and admin broadcasts |
| `/api/admin` | Dashboard analytics, sales metrics, user and order oversight |

## Getting Started

### Prerequisites

- **Node.js** 18+
- **Go** 1.23+
- **MySQL** 8.0+
- **Redis**

### 1. Backend Setup

```bash
cd server
cp .env.example .env
# Update .env with your MySQL, Redis, Cloudinary, Midtrans, SMTP, and JWT secrets
go mod download
go run cmd/main.go
```

On startup, the server auto-migrates tables and seeds initial data (including demo accounts such as `admin@velora.shop`).

### 2. Frontend Setup

```bash
cd client
npm install
```

Create `client/.env`:

```env
VITE_API_SERVICES=http://localhost:5002/api
VITE_API_KEY=your-api-key
VITE_GOOGLE_CLIENT_ID=your-google-client-id
VITE_MIDTRANS_URL=https://app.sandbox.midtrans.com/snap/snap.js
VITE_MIDTRANS_PUBLIC_KEY=your-midtrans-client-key
```

Start the development server:

```bash
npm run dev
```

## Deployment

- **Backend (Docker):** Configure `server/.env` and run `docker-compose up -d --build` (or `./deploy.sh`). Push to `main` triggers automated VPS deployment via `.github/workflows/deploy-server.yml`.
- **Frontend:** Build with `npm run build` inside `client/` and deploy `client/dist` to Vercel, Netlify, or any static host.

## License

MIT License.
