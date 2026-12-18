---
type: statement
kind: corollary
title: Denoising score matching at all noise levels
---

Let $(\alpha_t, \beta_t)_{t \in [\delta, T]}$ be continuous with $\alpha_t, \beta_t > 0$, let $\bfx_t \defeq \alpha_t \bfx_0 + \beta_t \bfz$ with $\EE \abs{\bfx_0}^2 < \infty$, and let $p_t$ be its density.
Let $\lambda : [\delta, T] \to (0, \infty)$ be continuous.
Among measurable $s : [\delta, T] \times \bbR^d \to \bbR^d$, written $s_t(x)$, with $\int_\delta^T \lambda(t) \EE \abs{s_t(\bfx_t)}^2 \, \rmd t < \infty$, the loss

$$
	\int_\delta^T \lambda(t) \, \EE \Big| s_t(\bfx_t) + \frac{\bfz}{\beta_t} \Big|^2 \, \rmd t
$$

is minimised exactly by the fields with $s_t = \nabla \log p_t$ almost everywhere for the law of $\bfx_t$, for almost every $t$.
