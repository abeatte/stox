# Code Delivery

## Development

```bash
npm install
npm run dev:all
```

The backend runs at `http://localhost:3001`; Vite runs at `http://localhost:5173`.

## Validation

Before merging an implementation:

1. Run `npm test`
2. Run `npm run lint`
3. Run `npm run build-server`
4. Run `npm run build`

For documentation-only changes, verify links and diff formatting; a full build is not required unless repository scripts are affected.

Live backend validation should include:

- `/alive`
- At least one live ticker request
- A cache-only request for the same complete ticker
- A cache-only request for a known incomplete or unknown ticker

## Branch Workflow

1. Pull fresh `main`.
2. Create a task-specific branch.
3. Implement and validate.
4. Pause for user validation.
5. Commit and merge only after approval.
6. Push `main`.
7. Deploy and verify only after approval.
8. Stop validation servers and confirm the final branch/worktree state.

## Deployment

`npm run predeploy` runs lint, tests, and production build.

`npm run deploy` publishes `dist` to GitHub Pages.

After deployment:

1. Confirm the website URL responds with HTTP `200`.
2. Confirm the expected `gh-pages` commit is published.
3. Leave `main` clean and synced unless the user explicitly requested an in-progress branch.
