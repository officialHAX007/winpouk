# GiftHub

**Your Money, Your Collection, Your Control.**

GiftHub is a private, single-owner personal finance and trading card tracker. It helps keep daily cash flow, card purchases and sales, collection inventory, and trading profitability organized in one place.

## Features

- Dashboard with balance, income, expenses, cash flow, and trading summaries.
- Transaction management with search, filters, date ranges, and sorting.
- Trading card purchase and sale records with costs, fees, notes, and optional photos.
- Inventory views for cards still owned, sold cards, and the full collection.
- Per-card realized profit calculations.
- Daily spending overview and monthly reports with charts.
- SQLite persistence, JSON backup/restore, and CSV export.
- Single-owner sign-in with salted password hashing and private session cookies.
- Soft pastel-pink responsive interface.

## Tech stack

React, Vite, TypeScript, Tailwind CSS, Recharts, Lucide, Node.js, Express, Prisma ORM, and SQLite.

## Requirements

Node.js 20.19+ (Node 22 LTS recommended) and npm 10+.

## Run locally

From the project root:

```bash
npm install
cp .env.example server/.env
npm run db:generate
npm run db:migrate
npm run dev
```

Open http://localhost:5173. The API runs locally on http://localhost:4000.

On first launch, create your own owner account. Choose a unique username and a strong password of at least 12 characters. There is no shared default password.

## Data and privacy

- SQLite database: `server/prisma/dev.db`
- Uploaded card images: `server/uploads/`
- The API and Vite development server are intended to run on localhost.
- Passwords are stored as salted scrypt hashes.
- API records and uploaded card photos require an authenticated session.
- Export JSON backups regularly and keep them somewhere safe.

**Do not commit** `.env` files, SQLite database files, uploaded personal card images, session secrets, or dependency folders. The repository intentionally contains source code and migration files only.

## Finance definitions

- Available balance = opening balance + income - expenses.
- Inventory cost includes costs of currently available cards.
- Realized trading profit includes completed card sales only.
- Unsold inventory is not added to cash balance.
- Card purchase/sale events create linked transactions to prevent double counting.

## Useful commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start frontend and API |
| `npm run build` | Build and type-check |
| `npm test` | Run finance calculation tests |
| `npm run db:generate` | Generate Prisma Client |
| `npm run db:migrate` | Apply database migrations |
| `npm run db:studio` | Open Prisma Studio |

## Project layout

```text
client/                 React + Vite frontend
server/prisma/          SQLite schema and migrations
server/src/             Express API and finance logic
.env.example            Local environment template
```
