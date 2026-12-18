---
type: statement
kind: proposition
title: Dynkin's martingale
---

Let $\bfx$ be a time-homogeneous Markov process with semigroup $(P_t)$ and generator $L$, and let $f$ be in the domain of $L$ with $L f$ bounded.
Then

$$
	\bfm_t \defeq f(\bfx_t) - f(\bfx_0) - \int_0^t L f(\bfx_s) \, \rmd s
$$

is a martingale.
