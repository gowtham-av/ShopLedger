# ShopLedger

ShopLedger is a Node.js and Express point-of-sale app for retail and wholesale billing. It includes product inventory, HSN-based GST, coupon pricing, customer Khata credit and settlement tracking, reports, and printable invoices.

## Run locally

```sh
npm install
```

Create a local database from the sanitized starter, then start the app:

```powershell
Copy-Item data/db.example.json data/db.json
npm start
```

Open <http://localhost:3000>. `data/db.json` is intentionally ignored by Git because it may contain customer and transaction data. Keep a private backup; do not commit live records. Use `data/db.example.json` to initialize an empty local database.

Set `ADMIN_KEY` in the environment to enable `/api/admin/export`; without it, the export endpoint is disabled. Do not store real keys in source control.

## Project map

- `server.js`: Express app and route mounting.
- `routes/`: product, order, customer, and report endpoints.
- `lib/`: pricing, GST, coupons, inventory, ledger, orders, storage, invoices, dates, and reports.
- `public/`: browser-based POS and management UI.
- `config.js`: shop details, tax slabs, coupon definitions, and environment-backed settings.
- `test/`: built-in Node test-runner tests.
- `docs/architecture.svg`: architecture and order-flow diagram.

## Invoice calculation change

`lib/invoice.js` now delegates totals and line GST to `lib/pricing.js`, matching checkout's HSN slab lookup, capped coupon discount before tax, and rounding. Run `node --test` to exercise the invoice characterization and checkout-parity cases.
