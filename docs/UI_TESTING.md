# Jest UI testing — technical handoff

## Purpose and current result

The application remains a static HTML/CSS/JavaScript web app. Jest is development tooling for verifying UI behavior; it is not a frontend framework and does not execute in the deployed application. The existing 15 Node tests remain. A new suite adds **16 Jest/jsdom cases**, producing 31 automated test cases in total. The combined run summary is saved in [test-results.txt](test-results.txt); individual Jest case names and outcomes are recorded in [ui-test-results.json](ui-test-results.json).

The UI suite imports the production `src/app.js`, attaches its real event listeners to the production HTML, and exercises the real CSV, analytics, strategy and portfolio modules. It verifies the integration between input events, calculations, and displayed content. These are DOM integration tests, not real-browser end-to-end tests.

## Dependencies and configuration

- Node.js 22 or newer is required; recorded execution used Node 24.22.3.
- `jest` and `jest-environment-jsdom` are pinned to **30.5.2** in `devDependencies`.
- `package-lock.json` records the resolved dependency graph and integrity hashes. Commit it with dependency changes; teammates should use `npm ci`.
- `jest.config.js` selects `jsdom`, sets a localhost URL, and discovers only `tests/ui/**/*.test.js`. The Node runner separately discovers `tests/*.test.js`; neither runner attempts to execute the other's cases.
- `transform: {}` disables code transformation. The project already uses native ECMAScript modules (`"type": "module"`), so no Babel, React or TypeScript layer is needed.
- The UI command invokes Node with `--experimental-vm-modules`, as described in [Jest's ESM documentation](https://jestjs.io/docs/ecmascript-modules). Its experimental warning is expected and is not a test failure. Revisit this configuration when upgrading Jest/Node.
- `--runInBand` runs the small suite in one process. `verbose: true` requests detailed reporting; the JSON artifact retains individual case names and outcomes. Mock cleanup options are enabled.

## Commands for the team

From the repository root, after checking out `feature/web-portfolio`:

```bash
npm ci
npm test
npm run build
```

`npm test` runs core tests followed by UI tests and stops with a nonzero exit code if either fails. It is the pre-merge check. The build confirms that deployment assets can still be generated.

| Command | Purpose |
|---|---|
| `npm run test:core` | Run the 15 calculation, data, acceptance and static-build cases |
| `npm run test:ui` | Run the 16 UI cases |
| `npm run test:ui -- --testNamePattern="pending submit"` | Isolate asynchronous submit regression |
| `npm run test:ui -- --coverage` | Optional coverage report; no percentage threshold is claimed |
| `npm run dev` | Serve the built app for manual browser checks |

The explicit Node invocation works across Windows, macOS and Linux without shell-specific environment-variable syntax. Install development dependencies when testing; `npm ci --omit=dev` does not install Jest. The build script copies only `public/` and `src/` into `dist/`, so test packages, test files, configuration and documentation are not shipped as site assets.

## Test harness and isolation

Before each case, the suite resets Jest's module registry, reconstructs the document from `public/index.html`, installs a controlled `fetch` function, and dynamically imports `src/app.js`. Resetting modules resets the app's private `priceText`, `version`, and `busy` state; replacing the DOM discards prior event listeners. The HTML script tag is not relied on to load the app: the dynamic import does that explicitly.

Only external boundaries are simulated:

1. **Dataset requests:** `fetch` returns the actual checked-in sample and metadata CSV text for the two known asset URLs. Any unexpected URL throws. No real Yahoo Finance, AI API, or network request is needed by the suite.
2. **File input:** a file-like object with `name`, `size`, and async `text()` is assigned to the input's `files` property, then `change` or `input` is dispatched. This verifies the application upload handler after file selection; it does not test the operating-system picker or the browser's native File implementation.
3. **Delayed response:** a deliberately unresolved Promise controls metadata loading. The test checks button disabling, duplicate-submit suppression, and rejection of a result made stale by editing the investment amount.

No portfolio-selection or calculation module is mocked. After each case, the document is cleared and the original global fetch property is restored. The `until` helper polls a visible state predicate every 5 ms with a bounded 500 ms limit, failing explicitly if the expected transition never happens. It does not rely on a fixed sleep to assume completion.

## Coverage and acceptance mapping

| Cases | Count | Assertions / requirement |
|---|---:|---|
| Invalid amounts | 5 | Blank, negative, zero, text and extra decimal precision display an error and hide results (AC2) |
| Missing data | 1 | Submitting without prices gives an actionable message (AC1/AC2) |
| All three profiles | 3 | Correct profile heading; four unique stocks; ≥3 sectors; displayed weights total 100.00%; dollars total $1,000; expected historical return/final value; $100 loss/$900 remaining; explanations (AC3–AC8) |
| Edited inputs | 1 | Amount/profile changes hide stale results (AC8) |
| Uploaded price data | 1 | File handler renders results without fetching the sample prices (AC1/AC8) |
| Malformed CSV | 1 | Error shown and results hidden (AC1/AC2) |
| Oversized CSV | 1 | File larger than 5,000,000 bytes rejected (AC2) |
| HTTP failure/retry | 1 | Dataset load failure surfaces an error; retry succeeds (AC8) |
| Pending submit | 1 | Disabled button, one metadata request, stale response discarded, subsequent request succeeds (AC8) |
| Custom metadata / escaping | 1 | Unknown tickers first fail, supplied metadata enables results, HTML-like company name remains text rather than becoming an image element (AC1/AC3/AC8) |

Profile expectations are fixed regression values for the supplied 12-stock dataset: Conservative 7.65% / $1,076.52; Balanced 10.90% / $1,108.97; Growth 21.76% / $1,217.62. Balanced's comparison must match its equal-weight historical value. These expectations are not computed by calling the production strategy a second time inside the test. Independent arithmetic remains covered in the core suite and [calculation verification](CALCULATION_VERIFICATION.md).

The suite intentionally uses explicit assertions rather than large HTML snapshots. A failure identifies a relevant behavior, count, amount or label. If changing the dataset or an approved strategy changes expected values, independently verify the new calculations before updating assertions.

## Responsibilities and limitations

The UI owner maintains DOM tests; the strategy owner reviews changed numerical expectations; the data owner reviews fixture/provenance changes; the lead runs the combined suite and records the exact reviewed revision before deployment. No automated GitHub workflow was added in this change; the lead can use the three-command sequence above in CI with a supported Node version.

jsdom does not validate real visual layout, CSS breakpoints, native file-picker behavior, browser navigation, complete accessibility, real server headers or Vercel deployment. The escaping case is a specific regression check, not a security audit. Full production behavior still requires the [manual release checklist](TESTING.md). No coverage percentage or deployed-browser pass is implied by these 31 cases.

## References

- [Jest ESM configuration](https://jestjs.io/docs/ecmascript-modules)
- [Jest DOM testing and jsdom](https://jestjs.io/docs/tutorial-jquery)
- [Jest configuration](https://jestjs.io/docs/configuration)
