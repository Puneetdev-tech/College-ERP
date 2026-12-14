# College ERP — Inventory Management System

A full-stack inventory, procurement, and campus maintenance management system built for **Rustamji Institute of Technology (RJIT)**. It replaces manual paper registers with role-based workflows for stock tracking, multi-stage purchase order approvals, departmental stock issuance, audit adjustments, and reporting.

## Features

- **Role-Based Access Control (RBAC):** JWT authentication with granular per-module permissions (`Dashboard`, `Inventory`, `Place Order`, `Receive Order`, `Issue Stock`, `Stock Adjustment`, `Analytics`, `Reports`, `Notifications`, `Users`, `Settings`, `Maintenance`) across roles such as Admin, Store Manager, Purchase Officer, Principal, and Account Office.
- **Inventory & Legacy Registers:** Categorized and subcategorized stock management with configurable low-stock thresholds, physical audit adjustments (`StockAdjustment`), and digitized legacy registers (General, Sanitary, and Electrical).
- **Multi-Step Purchase Order Approvals:** Configurable sequential approval chains (`ApprovalSequence` / `ApprovalStep`), order receiving with delivery slip/invoice uploads, and automatic stock updates.
- **Stock Issuance & Notifications:** Track items issued to departments and faculty with unit-cost logging and real-time low-stock and workflow notifications.
- **Maintenance Management:** Track campus maintenance units, locations, categories, and itemized repair/technician history.
- **Analytics & Reporting:** Interactive dashboards (`recharts`), printable report layouts, and `.xlsx` exports (`exceljs`).

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS v4, React Router v7, Axios, Recharts, ExcelJS, Framer Motion
- **Backend:** Node.js (ES Modules), Express, Prisma ORM, PostgreSQL, JWT, bcryptjs, Zod, Multer, Helmet, express-rate-limit
- **Testing:** Node.js test runner (`node --test`) and Supertest

## Project Structure

```text
College-ERP/
├── backend/
│   ├── prisma/          # Prisma schema, migrations, and seed script
│   ├── src/
│   │   ├── controllers/ # Route handlers
│   │   ├── middleware/  # Auth, permissions, rate limiting, uploads
│   │   ├── routes/      # Express API routes (/api/*)
│   │   └── app.js       # Express app configuration
│   ├── tests/           # API integration tests (auth, inventory, issue, order)
│   └── server.js        # Entry point
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── context/     # StoreContext (auth and global state)
│   │   └── pages/       # Route-level views
│   └── vercel.json      # SPA rewrite rules for Vercel
└── render.yaml          # Render deployment config for backend
```

## Local Setup

### Prerequisites

- Node.js 18+
- PostgreSQL database

### 1. Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=5000
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
JWT_SECRET="your-jwt-secret"
FRONTEND_URL="http://localhost:5173"
```

Run database migrations, seed initial data, and start the server:

```bash
npm run db:migrate
npm run db:seed
npm run dev
```

The API server runs at `http://localhost:5000` by default.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

The Vite dev server runs at `http://localhost:5173`. In development, configure `VITE_API_URL` if your backend is not on the default local URL.

## Running Tests

Backend integration tests cover authentication, inventory, stock issuance, and purchase orders:

```bash
cd backend
npm test
```

## Deployment

- **Frontend (Vercel):** Configured with `frontend/vercel.json` for SPA routing. Set Root Directory to `frontend` and configure `VITE_API_URL` to point to the deployed backend API (e.g., `https://<your-backend>.onrender.com/api`).
- **Backend (Render):** Configured via `render.yaml` (`rootDir: backend`, `buildCommand: npm install && npx prisma generate`, `startCommand: node server.js`). Set `DATABASE_URL`, `JWT_SECRET`, and `FRONTEND_URL` in the Render environment settings.
