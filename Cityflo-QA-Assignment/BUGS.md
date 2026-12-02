# Bugs

## [BUG-001] Active pack promises renewal while auto-renew is not configured

- **Severity:** P1
- **Severity rationale:** A paying commuter may rely on the explicit renewal copy and be left without a ride after expiry; recurring-money/access risk is central to this feature.
- **Area / feature:** Ride Pack / Auto-renew
- **Environment:** staging — `https://app.cityflostaging.com` · Chromium 159.0.8154.6 via Playwright · 2026-12-02 IST · candidate's own account (number omitted)
- **PRD reference:** §6 requires opt-in and says opted-out packs do not renew; Handoff asks QA to verify renewal claims.

### Steps to reproduce
1. Sign in to staging with your own number and buy Unlimited Monthly using the gateway sandbox option.
2. Open **Ride Pack** and view the active pack.
3. Compare the visible pack copy with `GET /api/v2/payments/ride-pack-autorenew/`.

### Expected
If the backend has no active renewal, the page should not tell the rider that the pack “Renews at the regular price.” If it is meant to renew, the API should expose the enabled renewal and its next renewal date, with the rider's opt-in recorded.

### Actual
The active pack says **“Trial price. Renews at the regular price.”** The same page says **“Buy your next pack whenever you like; it starts when this one ends.”** The 200 response from `/api/v2/payments/ride-pack-autorenew/` contained `has_autorenew: false`, `autorenew_offered: false`, and `renewal: null`.

### Evidence
Read-only API response fields above; no payment identifiers or session data recorded. Candidate confirmed the purchase used the sandbox. No renewal setting was changed.

### Notes
This is the single release blocker pending PM clarification. If “renews” means only a manually purchased next pack, the copy should say so. The report does not claim that a renewal charge was attempted or that a payment failed.

---

## [BUG-002] Unlimited Monthly plan has a finite 50-ride cap

- **Severity:** P2
- **Severity rationale:** The live plan's API sets a finite cap even though the PRD promises unlimited rides; a rider who exceeds the cap may lose the feature's core benefit.
- **Area / feature:** Ride Pack / Ride limits
- **Environment:** staging — `https://app.cityflostaging.com` · Chromium 159.0.8154.6 via Playwright · 2026-12-02 IST · candidate's own account (number omitted)
- **PRD reference:** §4 states no cap on rides in the validity window.

### Steps to reproduce
1. Sign in to staging and open **Ride Pack → See all plans**.
2. Inspect the Unlimited Monthly plan.
3. Compare it with `GET /api/v2/rides/get-lite-pack-details-with-plans/`.

### Expected
The 30-day unlimited plan should not impose a finite ride limit.

### Actual
The UI says **“Up to 50 rides.”** The 200 API response for `unlimited-rides-30-days` included `no_of_rides: 50` and `validity_days: 30`. The active-pack home response also contained `rides_total: 50`, while the page called the rides “Unlimited.”

### Evidence
Read-only plan and home API responses; no ride count was artificially driven to the limit.

### Notes
The visible “Up to 50 rides” reduces surprise, so this is not the chosen release blocker; it remains a core contract mismatch. No test attempted to consume 50 rides.

---

## [BUG-003] Unlimited Monthly price differs from the PRD flat ₹3,000

- **Severity:** P2
- **Severity rationale:** The displayed pack total is materially different from the documented price; checkout payment amount was not captured, so no wrong charge is claimed.
- **Area / feature:** Ride Pack / Pricing
- **Environment:** staging — `https://app.cityflostaging.com` · Chromium 159.0.8154.6 via Playwright · 2026-12-02 IST · candidate's own account (number omitted)
- **PRD reference:** §3 specifies a flat ₹3,000 on every route and says the pre-payment price is the charged price.

### Steps to reproduce
1. Sign in to staging and open **Ride Pack → See all plans** before an active pack, or inspect renewal plans in the active pack management view.
2. Compare the Unlimited Monthly price with `GET /api/v2/payments/ride-pack-autorenew/`.

### Expected
The monthly plan amount should be ₹3,000 regardless of route.

### Actual
Before purchase, the plan chooser displayed **₹5,450 total** and a separate first-pack ₹1,000 offer. After the pack was active, the renewal endpoint returned monthly `amount: 6450`. Both differ from the PRD's ₹3,000.

### Evidence
Plan chooser observation and 200 response from `/api/v2/payments/ride-pack-autorenew/` with the monthly renewal amount. The sandbox payment was confirmed by the candidate, but the payment request/response was not captured; the actual amount charged is therefore unverified.

### Notes
The handoff's P4 exception is limited to seat-price and fare-breakdown display, not the pack total. Treat as a spec/product pricing mismatch until Aditi confirms whether the PRD is stale. It is not the single blocker because the rider sees a price before proceeding and no hidden/incorrect charge was established.

