---
type: statement
kind: example
title: Score matching for a Gaussian model
---

Consider the model $s(x) = -\Lambda (x - m)$, with $m \in \bbR^d$ and $\Lambda$ symmetric positive definite, which is the score of $\calN(m, \Lambda^\inv)$.
Given a sample $x_1, \dots, x_n$ with mean $\bar x$ and positive definite covariance $S \defeq \frac{1}{n} \sum_i (x_i - \bar x)(x_i - \bar x)^\T$, the sample average of the score-matching loss is minimised at $m = \bar x$ and $\Lambda = S^\inv$.
