---
type: statement
kind: theorem
title: The Fokker–Planck equation
---

Under the hypotheses of [%full](statement:df-existence), the marginal laws $\mu_t$ satisfy, for every $f \in C_c^2(\bbR^d)$, the *weak forward equation*

$$
	\int f \, \rmd \mu_t = \int f \, \rmd \mu_0 + \int_0^t \int L_s f \, \rmd \mu_s \, \rmd s, \qquad t \in [0, T].
$$

If moreover $\mu_t(\rmd x) = p_t(x) \, \rmd x$ with $p \in C^{1, 2}((0, T) \times \bbR^d)$, and $b$ and $a$ are $C^1$ and $C^2$ in $x$, then $p$ solves the *Fokker–Planck equation*

$$
	\partial_t p_t = L_t^\ast p_t \defeq -\sum_i \partial_i\big(b_t^i p_t\big) + \frac{1}{2} \sum_{i, j} \partial_i \partial_j\big(a_t^{ij} p_t\big).
$$
