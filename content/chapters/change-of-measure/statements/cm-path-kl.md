---
type: statement
kind: theorem
title: Relative entropy between path laws
---

Let $b^1$, $b^2$ and $\sigma$ satisfy the hypotheses of [%full](statement:df-existence), and suppose that $b^1_t(x) - b^2_t(x) = \sigma_t(x) u_t(x)$ for a bounded measurable $u$.
For $i = 1, 2$ let $\rmP^i$ be the path law on $[0, T]$ of the solution of

$$
	\rmd \bfx_t = b^i_t(\bfx_t) \, \rmd t + \sigma_t(\bfx_t) \, \rmd \bfw_t, \qquad \bfx_0 \sim \mu^i_0.
$$

Then

$$
	\KL(\rmP^1 \mid \rmP^2) \le \KL(\mu^1_0 \mid \mu^2_0) + \frac{1}{2} \EE^1 \int_0^T \abs{u_t(\bfx_t)}^2 \, \rmd t,
$$

where $\EE^1$ is the expectation under $\rmP^1$.
If $\sigma_t(x)$ is invertible for all $t$ and $x$, the inequality is an equality.
