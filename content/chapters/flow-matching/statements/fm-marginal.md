---
type: statement
kind: theorem
title: The marginal velocity generates the interpolation
---

Let $\bfx_t = I_t(\bfx_0, \bfx_1)$ be an interpolant with $\EE \int_0^1 \abs{\partial_t I_t(\bfx_0, \bfx_1)} \, \rmd t < \infty$, and let $v : [0, 1] \times \bbR^d \to \bbR^d$ be measurable with

$$
	v_t(\bfx_t) = \EE\big[ \partial_t I_t(\bfx_0, \bfx_1) \mid \bfx_t \big] \quad \text{almost surely, for almost every } t.
$$

Then $(\mu_t)_{t \in [0, 1]}$ and $v$ solve the continuity equation.
