---
type: statement
kind: proposition
title: The probability-flow velocity of a schedule
---

Let $(\alpha, \beta)$ be a noise schedule with $f$ and $g$ as in [%full](statement:dm-forward-sde), and $p_t$ the density of $\bfx_t$, $t > 0$.
The velocity of the probability flow,

$$
	v_t(x) \defeq f(t) x - \frac{1}{2} g(t)^2 \nabla \log p_t(x),
$$

satisfies

$$
	v_t(x) = \dot\alpha_t \, \EE[\bfx_0 \mid \bfx_t = x] + \dot\beta_t \, \EE[\bfz \mid \bfx_t = x],
$$

with the conditional expectations under the version of the posterior law given by Bayes' formula.
