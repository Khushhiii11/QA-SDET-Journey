# Release decision — block on one issue

**Call: NO-GO until BUG-001 is resolved or Aditi clarifies and corrects the renewal promise.** I am blocking only on the conflict between the active-pack copy and renewal state. This is a verified UI/API contradiction, not a claim that a renewal payment was attempted.

## Blocker: BUG-001 — auto-renew promise vs backend state

- **Rule:** On every release candidate, if an active pack's API says `has_autorenew: false` or provides no renewal object, its rider-facing active-pack view must not say that it “renews.” If the UI says it renews, the same account state must expose the enabled renewal and next renewal date. Re-run this check after a sandbox purchase.
- **Case where the rule breaks:** A “trial price” may refer to the price of the next pack if the rider manually buys it; the page also says to buy the next pack whenever they like. In that case the word “renews” is merely imprecise copy. I keep the rule because the feature is explicitly recurring money and the contradictory promise can lead a commuter to rely on automatic renewal.
- **Cost and who pays:** Cityflo may delay the release for a copy/state correction. If the promise is taken literally while the API has no renewal, the rider may arrive without an active pack and pay per ride or be unable to travel. I did not observe a failed renewal or calculate a financial loss.
- **What changes my mind:** Aditi confirms this copy only describes manual repricing and the app changes it to say so, or engineering shows an opted-in mandate and next renewal date in the API that match the UI.

## Consequential non-blocking calls

### BUG-002 — finite 50-ride limit

- **Rule:** File P2 when the plan API caps rides despite the PRD's no-cap claim; do not block on this instance because the chooser explicitly says “Up to 50 rides.”
- **Case where the rule breaks:** The page also brands the plan “Unlimited Monthly,” which can reasonably be read as uncapped. Keep P2 pending PM clarification because the numeric limit is disclosed before purchase.
- **Cost and who pays:** Riders may have to buy another pack or pay per ride after 50 uses; support and riders bear the cost. No rider was tested to the cap.
- **What changes my mind:** Remove the API cap, or Aditi confirms 50 is the intended cap and updates the product language/PRD. If it is hidden or ride coverage stops earlier, raise severity.

### BUG-003 — displayed monthly amount differs from PRD

- **Rule:** File P2 when a monthly pack price differs from the PRD, but don't claim an overcharge without captured payment evidence; don't block this release solely on a clearly displayed pre-payment price while the PRD is v0.9 and no actual payable response was captured.
- **Case where the rule breaks:** A rider can still be offered a materially different price from the written contract, and the PRD says flat ₹3,000. I keep this non-blocking only because the rider sees the amount before confirming and Aditi explicitly warned that the draft is imperfect.
- **Cost and who pays:** Cityflo may lose conversion or trust if the price is not intended; riders who accept it pay the displayed pack price. No exact charge amount was captured.
- **What changes my mind:** Aditi confirms ₹3,000 remains binding, or a payment response differs from the selected checkout total. Either would justify blocking or escalating.

## What is knowingly shipped if BUG-001 alone is fixed

The 50-ride limit and displayed price difference remain open as P2 issues, not silently cleared. The cap is shown to the rider, and the actual charge was not captured; both need PM confirmation. Seat-price and fare-breakdown display issues remain P4/off the blocker list per Aditi's handoff. No load, retry, wrong-OTP, cancellation, or time-travel behavior was verified.

## Renewal evidence

- **Observed:** Active pack says “Trial price. Renews at the regular price”; it also tells the rider to buy the next pack manually. The renewal API returned `has_autorenew: false`, `autorenew_offered: false`, `renewal: null`.
- **Inferred:** The current pack has no automatic renewal configured; the UI copy risks implying otherwise.
- **Could not verify:** Renewal charge timing, payment failure/retry, 24-hour cutoff, post-expiry gap, or actual automatic renewal. No renewal was allowed to run.

## Scope and time

Live checks ran 2026-12-02, approximately 15:02–15:29 IST. One sandbox purchase was completed by the candidate. The payment request/response was not captured. Four Playwright checks ran: three failed on current PRD/app mismatches and one passed for validity text/API consistency. Stop here; do not broaden into repeated purchases or time-based behavior without a safe deterministic staging hook.

