# Cityflo QA Engineer take-home

Assessment artifacts for the Unlimited Monthly Ride Pack and auto-renew review.

- `TEST_PLAN.md` — scenario matrix, PM questions, observed results, and cuts
- `tests/ride-pack.spec.js` — four Playwright checks
- `BUGS.md` — verified UI/API mismatches with evidence and severities
- `DECISION.md` — one release blocker and the non-blocking calls
- `decisions.jsonl` — steering ledger

Run the read-only checks from this folder with `npm ci` followed by `npm test`. A local `auth.json` from the candidate's own staging login is required and is deliberately excluded from this repository. The tests do not submit purchases or change settings.

