# BookMeThat card workflow

A card is a job with one job: move through four phases in order, with evidence at each gate.
No phase starts until the previous gate is met. No card runs two phases at once.

## The four phases

1. Audit and analyse
   - Inventory the scope: pages, links, sitemap, redirects, forms, payments, affiliate links.
   - Pull the data: Search Console, Analytics, PageSpeed/Lighthouse, server/build logs, affiliate click data.
   - Find errors, bugs, technical reasons, blockers and every discrepancy.
   - Write each finding as: what is wrong, where, evidence, likely technical cause, severity, effort, fix.
   - Output: findings register. No website changes in this phase.

2. Fix and re-analyse
   - Fix the highest-value items properly, at the root cause, not by repeating a failed attempt.
   - One change set per fix where possible; commit and deploy.
   - Verify: build passes, live URLs return 200, canonicals and sitemap correct, no broken links or redirects, no console errors, performance not worse.
   - Re-run the audit. Output: what is good now, what is still bad, what changed, what did not work.
   - If a fix cannot be verified, the card does not move on.

3. Optimize and observe
   - Improve smoothness and efficiency: speed, layout stability, usability, clarity, conversion path, internal links.
   - Change one meaningful thing at a time where the data allows it.
   - Observe for a fixed window before claiming success (default 7-14 days, or until enough traffic).
   - Output: before/after numbers, what moved, what did not, what to keep or revert.

4. Target achievement and growth
   - Connect the work to the target: traffic, qualified leads, affiliate clicks, revenue, or the card's own metric.
   - Add the growth layer: content, internal links, offers, CTAs, indexing, partnerships, as applicable.
   - Measure against the target. Output: result vs target, next action, and whether the card is done.

## Gates

- Gate 1: findings register complete and reviewed (or explicitly accepted for autonomous low-risk work).
- Gate 2: fixes verified live and re-audit shows the issues resolved or honestly remaining.
- Gate 3: optimization observed for the set window with numbers.
- Gate 4: target measured; card Done only with the result recorded.

## Additions to your four phases

- Baseline before any change. A number without a before-value cannot prove a fix.
- One variable at a time where possible, so the result can be attributed.
- Rollback plan for every change that can affect revenue, checkout or links.
- Regression check after every deploy: key pages, links, affiliate links, sitemap, forms.
- Data quality check: missing or skewed data is itself a finding.
- Stop conditions: traffic or revenue drop, broken checkout, broken affiliate links, or a fix that cannot be verified. Stop and report.
- Re-audit on a schedule, not only when a card fires.
- Record the decision, not just the action: why this change, why now, what to watch.

## Card states and order

To Do → Audit (phase 1) → Fix (phase 2) → Optimize (phase 3) → Grow (phase 4) → Done.

A card moves only when its gate evidence is attached. Waiting is a valid state; jumping is not.

## Rules

- English only.
- Free tiers only; no paid tools or subscriptions.
- Credentials stay in files, never in chat, memory or git.
- Commit and push without asking; keep commits one-batch and high-signal.
- Report only what was actually run and verified.

## Scheduled phases for this card

- Phase 1 audit: 2026-12-24, 19:00 PKT.
- Phase 2 fix/re-analyse: 2026-12-26, 19:00 PKT.
- Phase 3 optimize/observe: 2027-01-05, 19:00 PKT.
- Phase 4 target/growth: 2027-01-07, 19:00 PKT.
