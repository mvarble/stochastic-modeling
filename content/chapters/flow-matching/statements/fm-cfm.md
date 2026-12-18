---
type: statement
kind: theorem
title: Conditional flow matching
---

Let $\bfx_t = I_t(\bfx_0, \bfx_1)$ be an interpolant with $\int_0^1 \EE \abs{\partial_t I_t(\bfx_0, \bfx_1)}^2 \, \rmd t < \infty$ and marginal velocity $v$.
For every measurable $u : [0, 1] \times \bbR^d \to \bbR^d$ with $\int_0^1 \EE \abs{u_t(\bfx_t)}^2 \, \rmd t < \infty$,

$$
	\int_0^1 \EE \abs{u_t(\bfx_t) - \partial_t I_t(\bfx_0, \bfx_1)}^2 \, \rmd t = \int_0^1 \EE \abs{u_t(\bfx_t) - v_t(\bfx_t)}^2 \, \rmd t + C,
$$

where $C$ does not depend on $u$.
In particular the marginal velocity minimises the left side, uniquely up to modification on a null set of $(t, x)$ for the measure $\mu_t(\rmd x) \, \rmd t$.
