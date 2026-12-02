# QA test plan — Unlimited Monthly + Auto-Renew

**Test window:** 2026-12-02, approximately 15:02–15:29 IST (client screenshot time through the last check). **Environment:** Cityflo staging, Chromium 159.0.8154.6 via Playwright 1.65.2, candidate's own authenticated account. Phone, home details, cookies, and tokens are omitted. The browser state file is local and ignored by Git.

## Setup and safety

- System: `https://app.cityflostaging.com`.
- OTP was entered by the candidate manually in the Playwright browser. No OTP or auth contents were shared.
- The candidate completed one Unlimited Monthly purchase and confirmed it used a sandbox payment. The payment request/response was not captured in the Playwright network log, so this report does not claim a verified charge amount.
- No further purchase, cancellation, pause, renewal toggle, retry, or destructive test was run by the agent. Payment and pack settings were only observed after the candidate's purchase.
- Never publish `auth.json`, traces, HARs, OTPs, cookies, headers, payment identifiers, phone numbers, or saved addresses. Network evidence below contains only relevant response fields.

## Scenario matrix

| ID | Priority | Scenario / checks | Expected | Result |
|---|---|---|---|---|
| P01 | P1 | Purchase Unlimited Monthly, compare amount and issued pack state. | PRD §§2–5: flat ₹3,000, 30 days, route-bound, unlimited rides; payment and issued pack agree. | Candidate completed one purchase using sandbox. Pack is active; the checkout payment request/response and exact amount charged were not captured. UI/API offer differs from PRD; BUG-002/003. |
| P02 | P1 | Verify auto-renew opt-in/default and persisted status. | PRD §6: default OFF; renewal only after explicit opt-in. | Active pack API returns `has_autorenew:false`, `autorenew_offered:false`, `renewal:null`; page copy says “Trial price. Renews at the regular price.” and separately says to buy the next pack manually. BUG-001. No toggle changed. |
| P03 | P1 | Inspect safe retry/idempotency behavior. | No duplicate charge or pack after a controlled failed attempt. | Not run: no safe deterministic failed-payment hook; no retry was attempted. |
| P04 | P2 | Compare active pack name, validity, ride limit, price, and API state. | UI and API agree with PRD §§2–5. | Partial: UI says “Unlimited Monthly,” “Valid till 31 Dec,” “Day 1 of 30,” “29 days left.” API says monthly plan `validity_days:30`, `no_of_rides:50`; home card `rides_total:50`, `rides_left:null`, `rides_left_text:"Unlimited rides"`. Validity label matched API. See BUG-002. |
| P05 | P2 | Toggle auto-renew off/on and verify persistence. | State remains consistent after reload; no immediate charge. | Not run: API reported auto-renew not offered and off for this pack. No setting was changed. |
| P06 | P2 | Check renewal date, cancellation cutoff, and next-pack dates without waiting a month. | PRD §6. | Partial: active pack shows 30-day validity and an end date; auto-renew endpoint reports no renewal. Renewal timing, 24-hour cutoff, and retry behavior could not be verified. |
| P07 | P2 | Check no-pack and lapsed-pack states on own account. | PRD §7. | Not run: would require changing pack state or another account. |
| P08 | P3 | Wrong OTP, 10-minute expiry, retry/error behavior. | PRD §8. | Candidate authenticated manually. Incorrect/expired OTP and rate-limit behavior not tested. |
| P09 | P4 | Seat-price and fare-breakdown display. | Handoff: treat as P4 and do not block. | Not run; outside this focused slice. |

## Observed evidence

1. `GET /api/v2/rides/get-lite-pack-details-with-plans/` returned 200. The `unlimited-rides-30-days` plan was represented as `validity_days: 30`, `no_of_rides: 50`, and a per-ride price. The plan chooser displayed “Unlimited Monthly,” “30 days · ₹5,450 total,” “Up to 50 rides,” and a first-pack offer of ₹1,000 off. This does not establish the final amount charged.
2. `GET /api/v2/payments/ride-pack-autorenew/` returned 200. Relevant fields: `has_autorenew: false`, `autorenew_offered: false`, `renewal: null`; the available monthly renewal plan amount was ₹6,450. The same page displayed “Trial price. Renews at the regular price.” and “Buy your next pack whenever you like; it starts when this one ends.”
3. `GET /api/users/get-home-data-main/` returned 200 with `ride_pack_card.validity_text: "Valid till 31 Dec"`, `rides_total: 50`, `rides_left: null`, `rides_left_text: "Unlimited rides"`, and `renewal: null`. The visible active-pack screen said Day 1 of 30 / 29 days left. This supports the validity-display check, not renewal success.
4. Playwright run: `npm.cmd test -- --reporter=line` — 4 tests total, 3 failed against current staging, 1 passed. Failures were the finite 50-ride cap, ₹6,450 renewal amount vs ₹3,000 PRD, and renewal copy while auto-renew was false. The validity/API consistency check passed.

## PM questions and provisional assumptions

1. **Price:** Is ₹3,000 still the committed Unlimited Monthly price? The live plan chooser showed ₹5,450 total before a first-pack ₹1,000 offer; renewal plan data showed ₹6,450. Provisional call: don't describe the charge as verified; treat the conflict as P2 pending PM confirmation. The handoff's P4 exception covers seat-price/fare-breakdown display, not the pack total.
2. **Ride cap:** Does “Unlimited” mean no limit, or is 50 rides the intended cap? Provisional assumption: a finite API value of 50 is a real cap until engineering confirms otherwise.
3. **Auto-renew copy/state:** Does “Renews at the regular price” imply an automatic charge? The endpoint said auto-renew was not offered and there was no renewal object; the page also told the rider to buy the next pack manually. Provisional assumption: the copy must not imply automatic renewal unless a renewal is actually configured.
4. **Validity anchor:** PRD §5 says “from first use” and also D through D+29 from purchase day. Is D purchase, first booking, or first completed ride? Provisional assumption: use the observed purchase/pack start dates and ask PM before filing a validity defect.
5. **Renewal schedule/failure:** What exact timestamp is the renewal date, and how does the 24-hour cutoff interact with retries? Provisional assumption: do not infer schedule or failure behavior from copy.
6. **Refunds:** Which cancellation events qualify for the 3-business-day refund promise, and when does its clock start? Provisional assumption: don't file without an eligible event definition.

## Automation choices and run instructions

The four checks cover the 30-day monthly plan cap, monthly renewal amount, consistency between renewal API state and customer-facing copy, and active-pack validity vs API. These pin recurring-money and pack-state risks while avoiding another purchase. Playwright is used as preferred by the brief.

OTP is entered manually once. The local `auth.json` storage state is loaded by `playwright.config.js` and excluded from Git. Tests use GET requests and navigation only; they do not buy, pause, cancel, or toggle auto-renew. Trace artifacts are ignored and must not be published because they may contain authenticated session data.

Run from this folder in PowerShell:

```powershell
npm.cmd test
```

**Current result:** 3 failing assertions reproduce current PRD/app mismatches; 1 validity consistency check passes. The latest test run is recorded in the conversation transcript; no raw trace/HAR is included in public artifacts.

## Cuts

No retry/idempotency, incorrect OTP, expiry/time-travel, auto-renew toggle, renewal charge, cancellation, another account, load/fuzzing, real payment rail, or seat/fare display testing. These were cut because shared staging is live, the flow concerns recurring money, no safe deterministic time/payment hook was identified, and the brief limits testing to respectful, hand-paced activity. Revisit after PM clarifies pricing, cap, and renewal semantics or supplies a safe deterministic hook.

