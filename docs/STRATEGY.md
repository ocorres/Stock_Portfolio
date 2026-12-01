# Exact portfolio rules

Every candidate contains exactly four distinct companies covering at least three sectors. All combinations of the eligible input universe are evaluated; no specific ticker or fixed number of sectors is embedded in selection. At 20 companies there are at most 4,845 combinations. All candidates use the same aligned dates and covariance matrix.

## Conservative (low risk objective)

For each candidate, compute inverse annualized individual volatility: 1/max(volatility, 0.000001). Normalize to weights; cap any weight above 40%, remove capped holdings from redistribution, and redistribute remaining weight proportionally among uncapped holdings until every weight is ≤40%. This also handles zero volatility. Select the candidate with the lowest annualized portfolio volatility under these weights. This is a minimum over these predefined allocations, not unrestricted mean-variance optimization.

## Balanced (medium risk objective)

Use 25% per holding for every candidate. Rank candidate weighted historical return descending and candidate portfolio volatility ascending. Tied metric values receive average ranks. Average the two ranks, with 50% weight each, and select the smallest average. Equal-weight comparison is intentionally identical for this profile.

## Growth (high risk objective)

Within each candidate, sort holdings by historical return descending, breaking equal returns by ticker alphabetically. Allocate 40%, 30%, 20%, 10% in that order. Choose the candidate with the highest weighted historical return, including when all returns are negative. No stocks are fabricated or removed just because they lost value.

## Tie-breaking and interpretation

After the main objective ties, prefer lower portfolio volatility, then alphabetical ticker sequence. Risk names describe objectives, not a guaranteed low-to-high ordering of realized volatility. The same stocks may appear in multiple profiles. Sectors are grouped case-insensitively while preserving display labels.

## Calculations

- Stock return: (last adjusted close − first adjusted close) / first adjusted close.
- Daily return: adjusted close[t] / adjusted close[t−1] − 1.
- Covariance: sample covariance of aligned daily returns, divisor n−1, multiplied by 252.
- Portfolio volatility: sqrt(wᵀΣw), using that annualized covariance matrix. This is a fixed-weight daily covariance estimate, not a simulation of drifting buy-and-hold weights.
- Portfolio return: sum(weight × stock historical return), exactly as required by the assignment.
- Historical final value: starting investment × (1 + portfolio return).
- Baseline: the same four selected stocks at 25% each, on the same dates.
- Decline: 10% of the original entered amount; remaining amount is 90% before display rounding.

Dollar allocations use largest remainders in integer cents; ties use alphabetical holding order. Displayed percentages use the same method in basis points to total 100.00%. Return and volatility calculations retain unrounded target weights. A tiny investment can round a selected holding to $0.00; the UI explains this. Scenario loss is rounded to cents and remaining cents equal input minus rounded loss.

The app rejects blank/non-numeric/nonfinite/negative/zero amounts, more than two decimals, and amounts above $1 billion (a documented numerical/UI bound). It rejects insufficient companies/sectors and missing metadata instead of relaxing the assignment's requirements. Short histories generate a warning; use approximately one year of daily data for the submission.
