# GiftHub — Personal Finance & Trading Card Tracker

A private, single-owner finance tracker built with React, Vite, TypeScript, Express, Prisma and SQLite. The first launch asks you to create your own owner username and password. All API routes and uploaded card photos require a signed, HTTP-only session cookie. GiftHub keeps cash flow separate from unsold card inventory and calculates realized profit only for completed card sales.

## Requirements

- Node.js 20.19+ (Node 22 LTS recommended)
- npm 10+

## Quick start

1. Extract `GiftHub-Ready-to-Use.zip` and open the `GiftHub-Ready-to-Use` folder in VS Code.
2. Install dependencies from the project root:

   ```bash
   npm install
   ```

3. Create the server environment file:

   ```bash
   cp .env.example server/.env
   ```

   `DATABASE_URL="file:./dev.db"` stores the SQLite database at `server/prisma/dev.db` (relative to the Prisma schema).

4. Generate Prisma Client and initialize the SQLite database:

   ```bash
   npm run db:generate
   npm run db:migrate
   ```

   This applies the checked-in SQLite migrations, including the single-owner account table. Use `npm run db:push` only if you intentionally choose schema sync instead of migrations; do not run both workflows on the same fresh database.

5. Start the development servers:

   ```bash
   npm run dev
   ```

6. Open **http://localhost:5173**. The API runs at **http://localhost:4000**.

## Useful commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start frontend and backend together |
| `npm run build` | Build frontend and type-check/build backend |
| `npm test` | Run financial calculation unit tests |
| `npm run db:generate` | Generate Prisma Client |
| `npm run db:migrate` | Apply checked-in SQLite migrations |
| `npm run db:push` | Create/update the local SQLite schema without a migration |
| `npm run db:studio` | Open Prisma Studio to inspect local data |
| `npm start` | Start the compiled API server |

## What is included

- Dashboard with live cash balance, income, expenses, net cash flow, inventory cost, realized card profit, charts and recent activity.
- Transaction CRUD, search, category/type/month/date-range filters and date sorting.
- Card purchase records with optional image upload, player/set/card details, seller and costs. Upload from gallery or mobile camera; replace photos when editing cards. Images are stored in `server/uploads/` and served only to a signed-in owner.
- Card sale records with buyer, sale date, sale price, fees and shipping; linked income and fee/shipping expenses are generated automatically.
- Edit card purchase details and revise completed sale details without creating duplicate linked transactions.
- Visual inventory gallery with card photos, search and tabs for cards still owned, sold cards and the full collection; per-card realized profit.
- Daily spending summary and weekly chart.
- Monthly reports, category breakdowns and month-over-month expense comparison.
- Settings for currency, date format and opening balance.
- JSON backup/restore and CSV transaction export.
- SQLite persistence; records survive application restarts.

## Financial definitions

- **Total income:** sum of all income transactions.
- **Total expenses:** sum of all expense transactions.
- **Net cash flow:** total income minus total expenses.
- **Available balance:** opening balance plus net cash flow.
- **Inventory cost:** purchase price plus additional purchase costs for available (unsold) cards only.
- **Realized trading profit:** sale price minus purchase price, additional costs, selling fees and shipping expenses for sold cards only.

Inventory cost is not added to available balance. A card purchase automatically creates one linked expense; a sale automatically creates one linked income transaction. Linked transactions cannot be separately edited or deleted, preventing accidental double-counting; edit or remove the originating card record instead.

## Data storage and backups

- SQLite file: `server/prisma/dev.db`
- Uploaded card images: `server/uploads/`
- JSON backups include transaction, card and settings records, plus uploaded card image data. Store backup files somewhere safe (ideally another drive/cloud location).
- Restoring a backup replaces the current database records. GiftHub asks for confirmation first.
- Resetting application data is destructive and requires two confirmations.

## Private sign-in and image privacy

- On first launch, GiftHub displays **Create your owner account**. Choose your own username and a strong password of at least 12 characters; there is no shared/default account and the developer cannot see or set your password.
- Only one owner account can exist. Passwords are stored as salted scrypt hashes, never as plain text. Login sessions use signed HTTP-only, SameSite=Strict cookies and expire after seven days. Repeated failed login attempts are rate-limited.
- The API binds to `127.0.0.1` and Vite binds to localhost by default. This is a private local app, not a hosted website. Do not change the bind address or expose ports 4000/5173 to the internet.
- Card image files are stored locally in `server/uploads/`. The `/uploads` route is protected by the same sign-in session; images are not intentionally public. JSON backups include the image bytes.
- Uploaded images are limited to 10 MB and JPEG, PNG, WEBP or GIF. The image picker supports choosing from your phone gallery and taking a new photo where the browser supports camera capture.
- Anyone with physical access to your computer or direct access to your project folder, SQLite database, or uploads directory may still access the local files. Use device-level encryption and keep backups private.
- Appearance supports both soft pink and warm ivory themes. Monthly report CSV export includes income, expenses, net cash flow, personal spending and realized trading profit.
- Currency selection changes display formatting; it does not convert stored amounts or perform foreign-exchange calculations.
- Before upgrading dependencies or changing the Prisma schema, export a JSON backup.

## Project structure

```text
GiftHub-Ready-to-Use/
├── client/                 # React + Vite + TypeScript UI
│   └── src/
│       ├── App.tsx         # Pages, forms, charts and navigation
│       ├── api.ts          # Typed API client
│       ├── types.ts        # Shared frontend types
│       └── styles.css      # Responsive pastel-pink design system
├── server/
│   ├── prisma/schema.prisma
│   └── src/index.ts        # Express API, CRUD, backups and calculations
├── .env.example
└── package.json
```


## Deploy to Railway (single service)

1. Deploy this repository as one Railway service using the included `Dockerfile` (do not deploy separate client/server services).
2. Attach a Railway Volume to the service at `/app/data`.
3. Add variables: `NODE_ENV=production`, `DATA_DIR=/app/data`, `UPLOAD_DIR=/app/data/uploads`, `DATABASE_URL=file:/app/data/gifthub.db`, `COOKIE_SECURE=true`, and a unique long random `SESSION_SECRET`.
4. Generate a public domain in Railway Networking.
5. The container runs `npm run db:push && npm start`; the API and built React app share the same HTTPS origin. Health check: `/api/health`.

The SQLite database, uploaded images, and fallback session-secret file live under `/app/data`. Do not remove the Volume or change its mount path after entering real data. Keep regular GiftHub JSON backups as an additional safeguard.
