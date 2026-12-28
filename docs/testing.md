# Testing

The test runner is Vitest. Frontend tests live in `src/`, and server tests live beside server modules.

```bash
npm test
npm run build-server
npm run lint
npm run build
npm run predeploy
```

Server tests should cover cache completeness, earnings boundaries, malformed Yahoo responses, host fallback, and abort behavior. Live network tests must tolerate provider throttling and changing market values.
