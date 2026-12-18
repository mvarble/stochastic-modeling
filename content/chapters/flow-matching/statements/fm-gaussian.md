---
type: statement
kind: example
title: The linear interpolant between Gaussians
---

Let $\mu_0 = \calN(m, s^2)$ and $\mu_1 = \calN(0, 1)$ on $\bbR$, with the independent coupling and the linear interpolant, and put $\gamma_t \defeq (1 - t)^2 s^2 + t^2$.
Then $\bfx_t \sim \calN\big( (1 - t) m, \gamma_t \big)$, and the marginal velocity is

$$
	v_t(x) = -m + \frac{\dot\gamma_t}{2 \gamma_t} \big( x - (1 - t) m \big).
$$
