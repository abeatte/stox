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
- For implementation tasks, start by fetching and checking out a fresh `main`, then create a focused feature branch.
- Pause on the feature branch after implementation for user validation.
- Commit, merge, push, deploy, and clean up only after the user confirms that stage.
- For documentation-only or explicitly multi-step tasks, keep work in one commit unless the user asks otherwise.
- Never silently merge, push, deploy, or destroy branch/worktree state.
- `npm run predeploy` runs lint, tests, and production build.
- `npm run deploy` publishes the website to GitHub Pages.
- Verify deployment with an HTTP `200` response and the deployed `gh-pages` commit.
- Use exact PIDs for process cleanup; stop validation servers before changing tasks.
- Do not edit the deployed `gh-pages` branch directly.

## Git and Validation Discipline

- Start with `git status --short --branch` and `git pull --ff-only` where appropriate.
- Preserve unrelated work; stash named, uncommitted work before switching branches and state the stash name.
- Never reset, force-push, amend, or rewrite history unless explicitly approved.
- Do not include unrelated lint warnings in a feature summary as failures; report errors separately from warnings.
- Live Yahoo tests must use valid symbols and tolerate provider throttling, changing prices, and partial third-party responses.
- Before the final response on a task, verify the worktree, branch state, server state, and deployment state relevant to the task.

## Commit Convention

- Use focused imperative commit subjects.
- Include the repository-specific Copilot co-author trailer.
- Do not commit secrets or generated `dist`/cache files.
