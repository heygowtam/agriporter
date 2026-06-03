# Agriporter

Offline-first financial settlement SPA for agricultural agents. Built with React, Tailwind CSS, and browser `localStorage`.

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (typically http://localhost:5173).

## Deploy to Vercel (via GitHub)

1. Push this repo to GitHub (see below).
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import your GitHub repo.
3. Vercel auto-detects **Vite**. Confirm:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Click **Deploy**. Your app will be live at `https://your-project.vercel.app`.

`vercel.json` is included so client-side routes (`/admin`, `/lots`, etc.) work on refresh.

### Push to GitHub

```bash
cd c:\Users\gauta\stockrun
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/agriporter.git
git push -u origin main
```

Create the empty repo first at [github.com/new](https://github.com/new) (name e.g. `agriporter`, no README).

## Login

| Username | Password   | Access                          |
|----------|------------|---------------------------------|
| `admin`  | `admin123` | Full admin + all operations     |
| `agent`  | `agent123` | Operations only (no admin area) |

Sessions are stored in `localStorage` (offline demo — not production-grade security).

## Features

- **Dashboard** — Buyer debt, vendor credit, agency revenue, and sales volume chart by product
- **Admin** — Clients, products, sale events, support information, CSV sales file upload
- **Lot Entry** — Process individual sales with automatic settlement math
- **Audit Ledger** — Full lot history with debit/credit/agency breakdown
- **Clearing House** — Mark buyer and vendor payments as paid
- **Support** — Agency contact and help text (editable by admin)

## Settlement math

| Line | Formula |
|------|---------|
| Gross price | Weight × Price per kg |
| Agency commission | 5% of gross |
| Yard levy | $2.50 flat |
| Total agency revenue | Commission + yard levy |
| Vendor net payout | Gross − total agency revenue |

## CSV import

Use columns: `RFID`, `Vendor`, `Buyer`, `Product`, `Weight`, `Price`. Client and product names must match registry entries exactly.

## Data

All data is stored under the `agriporter_data` key in `localStorage`. On first load, sample clients, products, and lots are seeded automatically.

To reset: clear site data in your browser or run `localStorage.removeItem('agriporter_data')` in the devtools console, then refresh.
