# Architecture and internal APIs

## Selected design: browser-local layered application

The browser downloads static assets from Vercel, then parses uploaded files and runs calculations locally. The user interface calls pure calculation functions. No HTTP business API, backend runtime or database is necessary.

```mermaid
flowchart TD
  UI["app.js: inputs and results"] --> Data["csv.js + data.js: parse and validate"]
  Data --> Analysis["analytics.js: returns and covariance"]
  Analysis --> Rules["strategies.js: eligible combinations"]
  Rules --> Portfolio["portfolio.js: allocation and comparison"]
  Portfolio --> UI
```

| Module | API | Responsibility |
|---|---|---|
| csv.js | parseCSV(text) → row objects | Strict quoted CSV parsing, header/row structure |
| data.js | parseMetadata(text) → Map; prepareDataset(text, metadata) → dataset | Metadata, date/price validity, common-date alignment, sector requirements |
| analytics.js | analyze(dataset) → analysis; portfolioVolatility(indices, weights, cov) → number | Historical returns, daily returns, sample covariance and annualization |
| strategies.js | suggest(analysis, profile) → selection | Enumerate eligible four-stock sets, allocate, rank and deterministically select |
| portfolio.js | parseAmount(text) → cents; allocateCents(cents, weights) → integer array; evaluate(selection, cents) → result | Amount validation, exact allocation totals, baseline and scenario |
| app.js | DOM event handlers; render(dataset, result) | Inputs, loading/error states, safe text rendering and result tables |

Metrics and weights are decimal numbers (0.10 means 10%). Monetary allocation inputs/outputs are integer cents. Arrays share ticker order. Data is sorted by ticker and common trading date before analysis. Errors are exceptions with user-readable messages. No module mutates a user's source file.

## Two designs considered

| Design | Benefits | Trade-offs | Decision |
|---|---|---|---|
| Browser-local layered HTML/CSS/JavaScript | Static Vercel hosting; private local uploads; no runtime dependencies or server state; calculations independently testable | Browser capacity limits; custom CSV parser and UI; no live metadata retrieval | Selected for the small, bounded 20-stock task |
| Python/Streamlit with server-side calculations | Fast data-science prototyping; convenient dataframe/UI tools | Requires a running Python application server and transmitting uploads to it; different hosting setup; less direct fit for static hosting | Considered as original proposal, not implemented |

## Design pattern

Strategy pattern: `profiles` maps each profile to its description and allocation function, while `suggest` applies the profile's selection objective. This is a lightweight function-based Strategy implementation, not a class hierarchy. Benefit: each policy can change without rewriting data parsing or portfolio arithmetic. Trade-off: shared enumeration still dispatches by profile for ranking; many more profiles would justify extracting full selection functions. Plain functions avoid unnecessary inheritance for three rules.

## Implementation and deployment

Node is used for development tests and copying static assets into dist, not for production calculations. Vercel serves dist/index.html, CSS, modules and bundled CSVs. Browser File API reads uploads in memory. On reload uploaded files must be selected again. Downloaded sample data remains an ordinary static resource. Uploaded text is HTML-escaped before rendering. The build excludes tests, documentation and source-maintenance scripts from public assets.
