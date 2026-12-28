# Stox — Server-Side Priorities

When making tradeoffs on server-side performance, function, or logic, use the following heuristic (in priority order):

1. **Accurate client responses** (highest priority): The values returned to the client must be complete and accurate. Never sacrifice data correctness for performance or simplicity.
   - Reject partial, invalid, or stale results.
   - Never cache incomplete scrapes or return them through cache-only mode.

2. **Accurate metrics and logs**: Server metrics and logs should always display the current, accurate state of the system. Do not defer, batch, or skip metric/log updates in ways that would misrepresent system state.

3. **Prompt cleanup of abandoned work**: Once the web page has ceased its requests (closed or cancelled), associated server-side processes and resources should be cleaned up as soon as possible — without compromising the above priorities.
   - Stop exact validation server PIDs, not processes by broad name when a PID is available.
   - Remove only generated or explicitly in-scope temporary files.

4. **Simplicity, reuse, and logical programming**: Prefer simple, reusable, and logically structured code whenever possible. Avoid unnecessary complexity or one-off solutions when a general approach works.

## Cache Invalidation

- A cache entry is not usable unless it passes the completeness policy.
- The slow-field cache has a 72-hour maximum TTL.
- The next earnings report invalidates slow fields earlier than that TTL.
- The effective slow-field expiry is the earlier of the maximum TTL or the earnings boundary.
- Failed or partial scrapes must never remain in the in-memory or disk cache.
