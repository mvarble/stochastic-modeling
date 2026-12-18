---
type: statement
kind: theorem
title: Rectification lowers every convex cost
---

Let $\pi$ be a coupling of $\mu_0$ and $\mu_1$ with finite second moments, and suppose that the marginal velocity $v$ of its linear interpolant satisfies the hypotheses of [%full](statement:fm-generation).
The *rectified coupling* $\pi^{\mathrm{R}} \defeq (\id, \Phi_{0, 1}) \push \mu_0$ is a coupling of $\mu_0$ and $\mu_1$, and for every convex $c : \bbR^d \to \bbR$,

$$
	\int c(y - x) \, \pi^{\mathrm{R}}(\rmd x, \rmd y) \le \int c(y - x) \, \pi(\rmd x, \rmd y).
$$
