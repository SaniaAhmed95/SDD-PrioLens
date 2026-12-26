# Phase 04 requirements

Follow the [mission](../mission.md) and [technical foundation](../tech-stack.md). Bring the prioritization workflow forward using an explicitly labeled sample workspace. Keep this branch independent of the Phase 02 package and Phase 03 server.

From the project root with Node 24, run `npm --prefix web ci`, then `npm run dev`. Open http://localhost:5173. The frontend works without a backend. For live status, start the Phase 03 API separately in its own checkout. Vite proxies /api/health to 127.0.0.1:3000/health. Set API_PORT before launching Vite to override the target port.

- Show total, scored and unscored counts. Search by title or key and combine product area and status filters.
- Add or edit ideas, preview Reach × Impact × Confidence / 100 ÷ Effort, round half up to two decimals, and rank highest first. Ties share rank. Keep unscored ideas last and separate from zero.
- Save sample edits in browser storage. Settings explain the method and connection and allow a confirmed reset.
- Show API availability with periodic checks and manual retry. An outage must leave sample data usable.

The browser calculation is a prototype preview. Reconcile it with the shared scoring engine during integration. Jira access, remote writes, user accounts and database persistence remain future work.
