# Testing and acceptance

Run `npm ci`, `npm test` and `npm run build`. The combined command runs 15 Node tests and 16 Jest/jsdom UI tests. See [UI technical handoff](UI_TESTING.md) for setup, test isolation, mocks, acceptance mapping and limitations. Numerical tolerance is 1e−9 for ratios; cents, counts and sector coverage use exact assertions. Core cases are in tests/core.test.js and tests/system.test.js; UI cases are in tests/ui/app.test.js. The saved run log is [test-results.txt](test-results.txt), with detailed UI outcomes in [ui-test-results.json](ui-test-results.json).

## Four testing types

1. Unit: CSV parsing, amount validation, return/covariance, capped weights, rounding and hand-calculated comparison.
2. Integration: CSV + metadata → aligned data → metrics → selection → evaluation, including malformed inputs.
3. System: static build asset/module wiring and browser interaction with the complete app.
4. Acceptance: all three profiles on the supplied dataset, arbitrary 20-company/five-sector data and the eight categories below.

## Eight acceptance categories

| ID | Testable criterion | Evidence |
|---|---|---|
| AC1 | Load documented data; 4–20 companies, ≥3 sectors; adjusted-price column and source labels | Data tests and DATA.md; sample has 252 common dates |
| AC2 | Accept positive amounts/profiles; reject blank, text, negative, zero, nonfinite, excess precision and unknown profiles | Amount and strategy tests; browser negative-input rejection |
| AC3 | Correct return and display ticker/company/sector | Hand fixture 100→110 = 10%; browser company rows |
| AC4 | Exactly four unique stocks and ≥3 sectors for every profile | Actual-sample and arbitrary-universe acceptance tests |
| AC5 | Weights total 100%; dollar allocations total input; display both | Allocation tests including $0.01 and $1,000.01; basis-point display test |
| AC6 | Correct weighted return, historical value and equal-weight comparison | $1,000 fixture → $1,050 versus $1,062.50; Balanced identical in browser |
| AC7 | Uniform 10% decline yields 10% loss, 90% remaining before cent rounding | Automated fixture and browser $100 loss/$900 remaining |
| AC8 | Explain rules and limits; complete flow; no runtime AI, login or trading | Browser result explanations, source review and system asset tests |

## Observed browser results

The local preview was opened in Chrome and the bundled 12-stock sample was used with $1,000. Balanced displayed 10.90% historical return, 16.42% annualized volatility, $1,108.97 historical value, and an identical equal-weight result. Conservative displayed 7.65%, 14.33%, $1,076.52. Growth displayed 21.76%, 22.94%, $1,217.62. Each displayed four holdings across three sectors and the $100/$900 scenario. Entering −10 displayed a validation error and hid stale results.

These figures describe calculations on the supplied file, not an independent verification of provider prices or future performance. Browser tests used the sample button. Jest now covers simulated file-input changes, unfamiliar-ticker metadata, malformed and oversized uploads, and all three rendered profiles. Real OS file-picker interaction, mobile layout, and deployed Vercel behavior still need verification. Do not mark those as passed from calculation tests alone.

## Manual release checklist

- [ ] Upload the original price CSV via the file picker; compare with sample-button results.
- [ ] Upload unfamiliar tickers; verify missing-metadata error, then upload matching metadata and obtain results.
- [ ] Try malformed, empty and oversized files; check helpful errors and no stale results.
- [ ] Review at phone and desktop widths; keyboard navigation, focus and table scrolling.
- [ ] Import repo into Vercel with Other / npm run build / dist.
- [ ] On the deployed URL, repeat all three profiles, upload flows and invalid-input checks.
- [ ] Confirm static headers and absence of unexpected external requests.
- [ ] Save deployment URL, revision, test date and actual outcomes.
- [ ] Add final report, slides, team names and Loom URL before Canvas submission.
