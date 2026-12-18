---
type: statement
kind: corollary
title: Relative entropy between marginals
---

In the setting of [%full](statement:cm-path-kl), let $\mu^i_t$ be the law at time $t$ under $\rmP^i$.
Then for every $t \in [0, T]$,

$$
	\KL(\mu^1_t \mid \mu^2_t) \le \KL(\mu^1_0 \mid \mu^2_0) + \frac{1}{2} \EE^1 \int_0^t \abs{u_s(\bfx_s)}^2 \, \rmd s.
$$
