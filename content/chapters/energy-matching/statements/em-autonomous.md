---
type: statement
kind: theorem
title: Regression without the time
---

Let $\bfx_t = (1 - t) \bfx_0 + t \bfx_1$ be the linear interpolant of a coupling with finite second moments, with marginal laws $\mu_t(\rmd x) = p_t(x) \, \rmd x$ for $t \in (0, 1)$ and marginal velocity $v$, and let $\bftau$ be uniform on $[0, 1]$ and independent of $(\bfx_0, \bfx_1)$.
Put $\bar p \defeq \int_0^1 p_t \, \rmd t$ and $\bar\mu(\rmd x) \defeq \bar p(x) \, \rmd x$, and

$$
	u^\ast(x) \defeq -\frac{1}{\bar p(x)} \int_0^1 p_t(x) \, v_t(x) \, \rmd t.
$$

Then for every measurable $u$ with $\int \abs{u}^2 \, \rmd \bar\mu < \infty$,

$$
	\EE \abs{u(\bfx_{\bftau}) - (\bfx_0 - \bfx_1)}^2 = \int \abs{u - u^\ast}^2 \, \rmd \bar\mu + C,
$$

with $C$ independent of $u$.
Among fields in the closure of $\{\nabla f : f \in C_c^\infty(\bbR^d)\}$ in $L^2(\bar\mu; \bbR^d)$, the loss is minimised by the orthogonal projection $P u^\ast$, characterised by

$$
	\int (u^\ast - P u^\ast) \cdot \nabla f \, \rmd \bar\mu = 0 \quad \text{for every } f \in C_c^\infty(\bbR^d),
$$

that is, $\divg\big( \bar p \, (u^\ast - P u^\ast) \big) = 0$ in the sense of distributions.
