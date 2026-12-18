---
type: statement
kind: example
title: The Brownian bridge
---

For Brownian motion in $\bbR^d$, the bridge from $x$ to $y$ on $[0, T]$ is the law of the solution of $\rmd \bfx_t = \frac{y - \bfx_t}{T - t} \, \rmd t + \rmd \bfw_t$ with $\bfx_0 = x$, which is also the law of

$$
	\bfx_t = x + \frac{t}{T} (y - x) + \Big( \bfw_t - \frac{t}{T} \bfw_T \Big), \qquad t \in [0, T].
$$

Its marginal at time $t$ is $\calN\big( \frac{T - t}{T} x + \frac{t}{T} y, \, \frac{t (T - t)}{T} I \big)$.
