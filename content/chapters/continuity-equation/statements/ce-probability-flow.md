---
type: statement
kind: theorem
title: The probability flow
---

Let $\bfx$ solve $\rmd \bfx_t = b_t(\bfx_t) \, \rmd t + g(t) \, \rmd \bfw_t$ on $[0, T]$, with $b$ satisfying the hypotheses of [%full](statement:df-existence) and $g$ continuous.
Suppose that on $(0, T] \times \bbR^d$ the law $\mu_t$ of $\bfx_t$ has a positive density $p_t$, of class $C^{1, 2}$ in $(t, x)$, and put

$$
	v_t(x) \defeq b_t(x) - \frac{1}{2} g(t)^2 \nabla \log p_t(x).
$$

Then $(\mu_t)_{t \in (0, T]}$ solves the continuity equation with the field $v$.
If moreover $v$ satisfies the hypotheses of [%full](statement:ce-uniqueness) on $[s, T]$ for some $s > 0$, and $\Phi$ is its flow, then $\mu_t = \Phi_{s, t} \push \mu_s$ and $\mu_s = \Phi_{t, s} \push \mu_t$ for all $t \in [s, T]$.
