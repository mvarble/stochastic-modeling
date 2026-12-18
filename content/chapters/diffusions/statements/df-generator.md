---
type: statement
kind: proposition
title: The generator of a diffusion
---

Under the hypotheses of the previous theorem, put $a_t \defeq \sigma_t \sigma_t^\T$ and, for $f \in C^2(\bbR^d)$,

$$
	L_t f(x) \defeq b_t(x) \cdot \nabla f(x) + \frac{1}{2} \tr\big(a_t(x) \nabla^2 f(x)\big) = \sum_i b_t^i(x) \, \partial_i f(x) + \frac{1}{2} \sum_{i, j} a_t^{ij}(x) \, \partial_i \partial_j f(x).
$$

For every $f \in C_c^{1, 2}([0, T] \times \bbR^d)$ the process $f(t, \bfx_t) - f(0, \bfx_0) - \int_0^t (\partial_s + L_s) f(s, \bfx_s) \, \rmd s$ is a martingale.
In particular, if $b$ and $\sigma$ are also continuous in $t$, then for $f \in C_c^2$, $\lim_{h \downarrow 0} h^\inv \big(P_{t, t + h} f(x) - f(x)\big) = L_t f(x)$ for every $x$.
