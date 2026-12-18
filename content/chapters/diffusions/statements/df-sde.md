---
type: statement
kind: definition
title: Stochastic differential equation
---

Let $b : [0, T] \times \bbR^d \to \bbR^d$ and $\sigma : [0, T] \times \bbR^d \to \bbR^{d \times m}$ be measurable, written $b_t(x)$ and $\sigma_t(x)$, let $\bfw$ be a Brownian motion in $\bbR^m$, and let $\bfx_0$ be an $\scrF_0$-measurable quantity in $\bbR^d$.
A *strong solution* of the stochastic differential equation

$$
	\rmd \bfx_t = b_t(\bfx_t) \, \rmd t + \sigma_t(\bfx_t) \, \rmd \bfw_t
$$

with initial value $\bfx_0$ is an adapted process with continuous paths such that, almost surely, $\int_0^T \big( \abs{b_t(\bfx_t)} + \abs{\sigma_t(\bfx_t)}^2 \big) \, \rmd t < \infty$ and

$$
	\bfx_t = \bfx_0 + \int_0^t b_s(\bfx_s) \, \rmd s + \int_0^t \sigma_s(\bfx_s) \, \rmd \bfw_s, \qquad t \in [0, T].
$$

The function $b$ is the *drift* and $\sigma$ the *diffusion coefficient*.
