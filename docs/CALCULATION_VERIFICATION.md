# Independent hand calculation

Use an investment of $1,000. Four stock returns are 10%, 0%, −5%, 20%, with weights 40%, 30%, 20%, 10% respectively. This is a calculation fixture, not a claim about real stocks or a Growth ranking.

Weighted return = 0.40(0.10) + 0.30(0) + 0.20(−0.05) + 0.10(0.20) = 0.04 − 0.01 + 0.02 = 0.05 = **5%**.

Historical final value = $1,000 × 1.05 = **$1,050**.

Equal-weight return = (0.10 + 0 − 0.05 + 0.20) / 4 = **6.25%**.

Equal-weight final value = $1,000 × 1.0625 = **$1,062.50**.

Uniform decline loss = $1,000 × 0.10 = **$100**. Remaining = **$900**.

For prices 100, 101, 110: historical return = (110−100)/100 = **10%**. Daily returns are 0.01 and 110/101−1. With two daily observations, sample standard deviation = absolute difference / sqrt(2); multiply by sqrt(252) for annualized volatility. The unit test independently constructs this expected value.

Perfectly offsetting returns can reduce risk: for covariance [[1,−1],[−1,1]] and equal weights, variance = .25−.25−.25+.25 = **0**, rather than the weighted average of the individual volatilities. The test embeds this example in a four-stock covariance matrix.

Rounding: $1,000.01 equally divided gives ideal allocations of $250.0025. Floor to cents and assign the extra cent to the alphabetically first holding: **$250.01, $250.00, $250.00, $250.00**. Sum is exactly $1,000.01.
