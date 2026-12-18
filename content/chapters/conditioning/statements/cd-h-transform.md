---
type: statement
kind: theorem
title: Doob's h-transform
---

Let $h$ be a positive space-time harmonic function such that $\EE h(0, \bfx_0) < \infty$ and $\sigma^\T \nabla \log h$ is bounded on $[0, t] \times \bbR^d$ for every $t < T$.
For $t < T$ define $\rmQ$ on $\scrF_t$ by

$$
	\rmQ(\rmd \omega) \defeq \frac{h(t, \bfx_t(\omega))}{\EE h(0, \bfx_0)} \, \rmP(\rmd \omega).
$$

These definitions are consistent in $t$.
Under $\rmQ$, $\bfx_0$ has law $h(0, x) \mu_{\bfx_0}(\rmd x) / \EE h(0, \bfx_0)$, and on $[0, T)$ the process $\bfx$ solves

$$
	\rmd \bfx_t = \big( b_t(\bfx_t) + a_t(\bfx_t) \nabla \log h(t, \bfx_t) \big) \rmd t + \sigma_t(\bfx_t) \, \rmd \tilde\bfw_t
$$

for a $\rmQ$-Brownian motion $\tilde\bfw$.
