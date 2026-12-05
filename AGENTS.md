# Repository Guidelines

## Project Structure & Module Organization

This is a small Node.js/Express application with no separate build step. `server.js` starts the app and mounts the routers in `routes/`. Business logic lives in `lib/`: pricing, tax, coupons, inventory, orders, ledger, reporting, dates, invoice rendering, and JSON storage. The browser UI is in `public/` (`index.html`, `js/app.js`, and `css/style.css`). `config.js` contains shop and application settings. `data/db.json` is the local data store; `docs/architecture.svg` diagrams the current structure. There is no test directory in the repository.

## Build, Test, and Development Commands

- `npm install` installs dependencies from `package.json` and `package-lock.json`.
- `npm start` runs `node server.js`; open `http://localhost:3000` locally.
- `npm test` is currently a placeholder that exits with an error; no automated test suite is configured.

There is no compile or build command. Stop the local server when finished.

## Coding Style & Naming Conventions

Follow the existing CommonJS and JavaScript style: two-space indentation, single-quoted strings, semicolons, and `var` declarations. Use camelCase for variables and functions, and lowercase descriptive filenames such as `pricing.js` or `gst-reconciliation`. Keep HTTP request/response handling in `routes/` and reusable business rules in `lib/`. Avoid duplicating pricing, tax, or coupon calculations; keep checkout and invoice figures consistent.

## Testing Guidelines

No test framework or coverage requirement is configured. For changes, manually exercise the relevant route and browser flow, and compare stored order totals with the invoice/reconciliation view. Add focused automated tests if introducing a test framework; use descriptive names that identify the behavior being checked.

## Commits and Pull Requests

Git history is unavailable in this checkout, so no commit message convention could be confirmed. Use short imperative commit subjects (for example, `Fix invoice GST calculation`). Pull requests should explain the behavior change, list verification performed, link any issue when available, and include screenshots for visible UI changes.

## Security and Data Notes

Do not commit real customer or transaction data. `data/db.json` contains customer and financial records; use sanitized fixtures for development. Keep secrets out of source control, and treat changes to totals, tax slabs, coupons, Khata balances, or inventory as data-sensitive.
