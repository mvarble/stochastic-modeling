---
type: statement
kind: proposition
title: A family of processes with the same marginals
---

Let $\bfx$ solve $\rmd \bfx_t = b_t(\bfx_t) \, \rmd t + g(t) \, \rmd \bfw_t$ under the hypotheses of [%full](statement:tr-reversal).
For each $\lambda \ge 0$, the densities $p_t$ solve, on $(0, T]$, the Fokker–Planck equation of

$$
	\rmd \bfy_t = \Big( b_t(\bfy_t) + \frac{\lambda^2 - 1}{2} g(t)^2 \nabla \log p_t(\bfy_t) \Big) \rmd t + \lambda g(t) \, \rmd \bfw_t,
$$

and the densities $p_{T - s}$ solve, on $[0, T)$, the Fokker–Planck equation of

$$
	\rmd \bar\bfy_s = \Big( -b_{T - s}(\bar\bfy_s) + \frac{1 + \lambda^2}{2} g(T - s)^2 \nabla \log p_{T - s}(\bar\bfy_s) \Big) \rmd s + \lambda g(T - s) \, \rmd \bar\bfw_s.
$$

If that equation has unique solutions among continuous families of probabilities, as when the coefficients satisfy the hypotheses of [%full](statement:df-fp-uniqueness) for $\lambda > 0$ or of [%full](statement:ce-uniqueness) for $\lambda = 0$, then a solution started at time $0$ from $\mu_T$ has law $\mu_{T - s}$ at every time $s$.
