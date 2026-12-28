# Code Delivery

## Development

```bash
npm install
npm run dev:all
```

The backend runs at `http://localhost:3001`; Vite runs at `http://localhost:5173`.

## Validation

Before merging:

1. Run `npm test`
2. Run `npm run lint`
3. Run `npm run build-server`
4. Run `npm run build`

## Deployment

`npm run predeploy` runs lint, tests, and production build.

`npm run deploy` publishes `dist` to GitHub Pages.
