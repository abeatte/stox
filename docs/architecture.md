# Stox Architecture

## Runtime

- Frontend: React 18, TypeScript, Vite
- Server: Express 5, Node.js, Puppeteer
- Frontend port: 5173
- Backend port: 3001
- Data source: Yahoo Finance

## Request Flow

1. `useStockData` connects to the backend or refresh endpoint.
2. `YahooFinanceAdapter` calls `GET /api/stock/:ticker` or `POST /api/refresh-stocks`.
3. `fetchTickerData` deduplicates requests and starts the scraper.
4. The scraper collects quote, live price, balance-sheet, and profile data.
5. Complete results are returned and cached; incomplete results are not persisted.

## Cache Model

The disk cache stores complete ticker results and earnings metadata.

- Slow-field TTL: 72-hour maximum
- Earnings invalidation: cache expires at the next earnings report boundary
- Effective slow-field expiry: the earlier of 72 hours or the next earnings report

`isCompleteResult()` is the quality gate. A result must have a valid positive price and the fields required for its instrument type. Normal equities require sector and industry.

## Process and Storage Boundaries

- `.stock-cache.json` is generated server state and must not be committed.
- `dist/` is generated build output and must not be committed.
- `gh-pages` contains deployed site output; source changes belong on `main` or a feature branch.
