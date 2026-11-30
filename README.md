# Portfolio Lab

An educational, browser-based stock portfolio application for CMPE165. Upload historical adjusted prices, enter a hypothetical investment, and compare Conservative, Balanced and Growth strategies. No login, trading, database or runtime AI API.

## Deliverables:
Report: https://docs.google.com/document/d/1fXVC3rIwTnnd4_31omdwrKfWtmUeZa4Mc7npqbcLeWM/edit?tab=t.0#heading=h.mx5ryxetv5sm
Loom Recording: https://www.loom.com/share/b606eb1d798a4e6bb88a1c706ab50db6
Presentation: https://docs.google.com/presentation/d/1EBJB1Dw6Xwd3I5myJXMYm-LxMXZV7oCYONkV_QEyIf0/edit?usp=sharing

## Run locally

Requires Node.js 22 or newer. There are no third-party runtime dependencies. UI tests use Jest 30.5.2 and jest-environment-jsdom 30.5.2 (development dependencies). Node 24 is used for the recorded verification.

```bash
git clone https://github.com/ocorres/Stock_Portfolio.git
cd Stock_Portfolio
git checkout feature/web-portfolio
npm ci
npm test
npm run build
npm run dev
```

Open http://localhost:4173. Run `npm run build` again after source edits. Do not open index.html directly through file://, because the app loads JavaScript modules and sample files over HTTP.

## Features

- CSV upload and bundled 12-stock sample; optional metadata upload for unfamiliar companies.
- Any 4–20 companies spanning at least three sectors; exactly four selected stocks.
- Historical return, annualized volatility, portfolio covariance and sector coverage.
- Three deterministic profiles with selection explanations, weights and cent-exact allocations.
- Same-four-stock equal-weight benchmark and historical final value.
- Uniform 10% decline scenario, input validation and data-cleaning notices.
- Local file processing: uploaded contents are not sent to a server or stored after a reload.

## Input files

Price CSV: `date,ticker,adjusted_close`. Dates must be YYYY-MM-DD and prices positive and finite. Supply approximately one year of daily adjusted prices in USD. Maximum 5 MB/file and 30,000 price rows. Upload 4–20 unique tickers.

Optional metadata CSV: `ticker,company,sector`. Quote company names containing commas. Metadata overrides bundled labels for matching tickers. Every uploaded ticker must have metadata; never guess a missing sector. Use the source's sector label and retain its source URL in your dataset documentation. Metadata is user-supplied and is not independently authenticated by the app.

Sample files: [prices](public/data/sample-prices.csv) and [metadata](public/data/metadata.csv). See [data provenance and cleaning](docs/DATA.md).

## Strategy and architecture

Frontend: HTML, CSS and JavaScript, not Streamlit. Layered architecture with six JavaScript modules. The Strategy pattern isolates the risk-profile rules. [Architecture, APIs and alternative design](docs/ARCHITECTURE.md) · [Exact strategy rules](docs/STRATEGY.md).

## Vercel deployment

Import this repository into Vercel. Select the `feature/web-portfolio` branch for a preview, or merge the reviewed PR before deploying main. Framework preset: **Other**. Build command: `npm run build`. Output directory: `dist`. No environment variables or API keys are needed. `vercel.json` contains these settings and security headers. See [Vercel build configuration](https://vercel.com/docs/builds/configure-a-build).

Deployment status: **not deployed or verified on Vercel yet**. Local browser verification is not deployment verification. Follow [deployment checklist](docs/TESTING.md) after connecting the repository.

## Team and submission status

| Role | Name | Checklist |
|---|---|---|
| Member 1 — Lead / integration / deployment | To assign | [Lead](docs/handoff/01_LEAD.md) |
| Member 2 — Data / analysis | To assign | [Data](docs/handoff/02_DATA.md) |
| Member 3 — Strategy / portfolio math | To assign | [Portfolio](docs/handoff/03_PORTFOLIO.md) |
| Member 4 — UI / demo | To assign | [UI](docs/handoff/04_UI.md) |

Start with [the shared handoff](docs/handoff/00_START_HERE.md). These checklists supersede the previous Streamlit/fixed-four-sector plan.

- [Jest UI testing technical handoff](docs/UI_TESTING.md)
- [Test cases, results and acceptance criteria](docs/TESTING.md)
- [Independent calculation verification](docs/CALCULATION_VERIFICATION.md)
- [AI-use disclosure](docs/AI_USE.md)
- Final report: **pending team review and completion** (1,500–2,000 words).
- Presentation slides: **pending**.
- Loom video URL: **pending team recording** (maximum one minute).
- Team-member names: **pending**.

Do not submit until the remaining deliverables and links are complete. The original brief specifies ≤6 slides and ≤5 minutes; later class notes mention 7 minutes. Confirm the updated presentation limit with the instructor, and use the stricter limit until confirmed. Upload all final deliverables to the repo before presenting; submit only the repo URL through Canvas.

## Limits

Educational information only, not investment advice or a forecast. Strategies select and evaluate on the same period, introducing selection bias. Low/medium/high are relative objectives and do not guarantee volatility ordering. Four stocks provide limited diversification. Historical volatility estimates assume daily observations and may be unreliable with gaps. Fees, taxes, liquidity, transaction costs and currency conversion are excluded. Fractional shares are assumed. A uniform 10% decline affects every fully invested portfolio equally.
