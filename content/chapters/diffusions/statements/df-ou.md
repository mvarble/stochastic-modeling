---
type: statement
kind: example
title: The Ornstein–Uhlenbeck process
---

For $\theta > 0$, the *Ornstein–Uhlenbeck process* is the solution of

$$
	\rmd \bfx_t = -\theta \bfx_t \, \rmd t + \sqrt{2 \theta} \, \rmd \bfw_t.
$$

Its transition law is $\mu_{\bfx_t \mid \bfx_0}(\cdot \mid x) = \calN\big(e^{-\theta t} x, (1 - e^{-2 \theta t}) I\big)$.
Equivalently, $\bfx_t$ has the law of $e^{-\theta t} \bfx_0 + \sqrt{1 - e^{-2 \theta t}} \, \bfz$ with $\bfz \sim \calN(0, I)$ independent of $\bfx_0$.
The law $\calN(0, I)$ is invariant: if $\bfx_0 \sim \calN(0, I)$ then $\bfx_t \sim \calN(0, I)$ for every $t$.
