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

Test live values by shape and quality, not fixed daily numbers:

- `ticker` matches the requested symbol
- `price` is a positive finite number
- `quoteType` is valid
- Complete entries satisfy the existing completeness policy
- Cache-only complete entries return data
- Cache-only unknown or incomplete entries return `404`

Existing lint warnings are not lint failures. Report lint errors separately from warnings and do not modify unrelated warning-producing code unless the task includes lint cleanup.
