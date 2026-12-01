# Member 2 — Data / Analysis

Name: Julian Christian Simmons  Due: 11/30/2026  Reviewer: Lead

Own src/csv.js, src/data.js, src/analytics.js, public/data and docs/DATA.md. Hand validated dataset and analysis objects to Member 3; metadata schema to Member 4.

- [✔️] D1 Verify the supplied file source, exact historical period and adjustment method; add original retrieval script/version if available.
- [✔️] D2 Check all company names, tickers and provider sector labels; retain source URLs.
- [✔️] D3 Explain CSV quoting, required headers, price/date validation and duplicate rules.
- [✔️] D4 Verify common-date intersection and warnings; ensure no invented/interpolated prices.
- [✔️] D5 Independently verify historical return, daily returns, sample covariance and 252-day annualization.
- [✔️] D6 Test different company counts/sectors, missing metadata and invalid prices/dates.
- [✔️] D7 Provide a second valid dataset/metadata example for UI integration without hardcoding ticker selection.
- [✔️] D8 Review calculation fixtures with Member 3 and integration changes from the lead.
- [✔️] D9 Write ~350 report words and supply data notes for slides; document provenance limitations honestly.
- [✔️] D10 Submit PR with tests, sample object schema, source documentation, AI-use and reflection notes.

Handoff evidence: PR/commit ✔️ ; tests ✔️ ; blockers: none; next action: none.
Complete when the engine consumes the documented analysis schema and the UI can display accurate company/sector information for both bundled and custom metadata.
