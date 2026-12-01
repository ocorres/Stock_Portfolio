# Member 3 — Portfolio Strategy / Math

Name: Julian Christian Simmons  Due: 11/30/2026  Reviewer: Lead + Member 2 for formulas

Own src/strategies.js, src/portfolio.js, docs/STRATEGY.md and calculation verification. Input is aligned metrics/covariance; output is selection plus evaluation for the UI.

- [✔️] P1 Explain eligibility: exactly four unique stocks and at least three sectors from any 4–20-stock universe.
- [✔️] P2 Verify Conservative inverse-volatility redistribution and 40% cap, including zero volatility.
- [✔️] P3 Verify Balanced candidate return/risk average ranks and tie handling; weights remain 25% each.
- [✔️] P4 Verify Growth return-ranked 40/30/20/10 allocations and maximum weighted-return selection.
- [✔️] P5 Test deterministic ties, all-negative returns and overlapping profile selections.
- [✔️] P6 Independently check covariance-aware portfolio risk; distinguish it from a weighted average of volatility.
- [✔️] P7 Verify exact cents and displayed percentage totals, tiny amounts and numerical bounds.
- [✔️] P8 Verify equal-weight baseline and 10% starting-investment decline using hand fixtures.
- [✔️] P9 Write ~400 report words on rules and Strategy pattern benefits/trade-offs; prepare strategy/design slides.
- [✔️] P10 Hand reviewed API samples, test results, AI-use and reflection notes to UI owner and lead.

Handoff evidence: PR/commit: ✔️; tests: ✔️; blockers: none; next action: none.
Complete when all profiles work on bundled and alternate universes, explanations match the actual rules, and Member 2 independently verifies the math.
