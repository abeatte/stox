# Agent Instructions

## Repository

- Stox is a React 18, TypeScript, and Vite application.
- The Express server in `server/` runs on port 3001.
- The frontend uses the Google Sheets-like UI in `src/`.
- Yahoo Finance is the external data source. Never present partial or stale data as verified live data.

## Server and Cache

- Preserve the fast path: refresh quote price and change data without repeating slow balance-sheet/profile stages.
- Slow fields are sector, industry, related tickers, assets, goodwill, intangible assets, liabilities, and shares outstanding.
- Cache only complete results that satisfy `isCompleteResult()`.
- Never return incomplete entries from `cacheOnly=true`.
- In-memory and disk cache entries must be removed when they are incomplete or invalid.
- Slow-field cache reuse expires at the earlier of:
  1. the 72-hour maximum TTL; or
  2. the next earnings report timestamp.
- Keep live price refreshes and slow-field reuse separate. A slow-field cache hit is not a reason to return a stale price.
- Preserve abort and in-flight request handling; disconnected clients must not leave abandoned scrapes running indefinitely.

## Code Conventions

- Use strict TypeScript.
- Use explicit `.js` extensions for server imports that compile with NodeNext.
- Use `type` imports for type-only frontend imports.
- Keep numeric external values nullable and validated before use.
- Use existing helpers for parsing, formatting, error conversion, and cache completeness.
- Add focused tests beside implementation modules.

## Testing

- Run `npm test` for the complete Vitest suite.
- Run `npm run build-server` for Express/Puppeteer server changes.
- Run `npm run lint` for repository lint checks.
- Run `npm run build` before production/deployment work.
- Tests may use mocks; live Yahoo data is best-effort and must not be asserted as a fixed value.

## Delivery

- Keep `main` deployable.
- Make changes on a branch, pause for validation, then commit and merge only after approval.
- `npm run predeploy` runs lint, tests, and production build.
- `npm run deploy` publishes the website to GitHub Pages.
