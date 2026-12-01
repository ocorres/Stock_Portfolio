# Data provenance and cleaning

The team supplied `CMPE165_12_Stocks_Adjusted_Close_20261122.csv`, preserved as `public/data/sample-prices.csv`. The user identifies its price source as Yahoo Finance accessed using yfinance. The original download script, yfinance version and exact retrieval timestamp were not supplied; these must be added by the team if available. A filename date is not proof of an exact retrieval time. Prices have not been independently re-downloaded or certified against the provider.

- Historical period in the supplied file: 2025-11-20 through 2026-11-20.
- 3,024 price records, 12 tickers, 252 observations each.
- Fields: date, ticker, adjusted_close.
- No blank cells or duplicate date/ticker keys found in the initial inspection.
- Sample currency assumption: US-listed prices in USD. Uploads must share the same currency; the app cannot infer currency from this three-column format.
- yfinance project: https://github.com/ranaroussi/yfinance

## Sector and company information

Yahoo Finance company profiles/quote pages were checked on November 22, 2026. Metadata is a fixed snapshot for reproducibility, not a live lookup. Sector labels are the provider labels. Unknown symbols require a metadata CSV with documented source labels.

| Ticker | Company | Sector | Source |
|---|---|---|---|
| LMT | Lockheed Martin Corporation | Industrials | https://finance.yahoo.com/quote/LMT/profile/ |
| PWR | Quanta Services, Inc. | Industrials | https://finance.yahoo.com/quote/PWR/ |
| CARR | Carrier Global Corporation | Industrials | https://finance.yahoo.com/quote/CARR/ |
| PAC | Grupo Aeroportuario del Pacífico, S.A.B. de C.V. | Industrials | https://finance.yahoo.com/quote/PAC/ |
| SHOP | Shopify Inc. | Technology | https://finance.yahoo.com/quote/SHOP/profile/ |
| ADBE | Adobe Inc. | Technology | https://finance.yahoo.com/quote/ADBE/profile/ |
| NOW | ServiceNow, Inc. | Technology | https://finance.yahoo.com/quote/NOW/profile/ |
| NVDA | NVIDIA Corporation | Technology | https://finance.yahoo.com/quote/NVDA/profile/ |
| PCG | PG&E Corporation | Utilities | https://finance.yahoo.com/quote/PCG/ |
| CWEN | Clearway Energy, Inc. | Utilities | https://finance.yahoo.com/quote/CWEN/ |
| AWK | American Water Works Company, Inc. | Utilities | https://finance.yahoo.com/quote/AWK/ |
| NRG | NRG Energy, Inc. | Utilities | https://finance.yahoo.com/quote/NRG/ |

## Cleaning rules

1. Parse quoted CSV, BOM and CRLF; trim cells and normalize header case and ticker case.
2. Reject malformed rows, impossible dates, nonfinite/nonpositive prices and conflicting duplicate prices.
3. Remove identical duplicate date/ticker rows and report the count.
4. Require metadata for every symbol and at least three distinct sectors.
5. Sort trading dates and retain their intersection across all uploaded stocks, so every portfolio uses the same period. Report excluded dates. No price interpolation or forward fill.
6. Require at least three common dates for sample covariance. Warn if the date span is outside 300–400 days or count outside 200–270 observations. This warning does not certify daily frequency or one-year completeness.
7. Leave the original file unchanged. Record source and cleaning choices for any replacement dataset. Verify provider data-use/redistribution permissions before public deployment; this repo begins private.
