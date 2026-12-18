---
type: statement
kind: proposition
title: Entropy dissipation
---

Let $\mu_t$ be the law of the Langevin diffusion at time $t$, and suppose that on an interval of times it has a positive density $p_t$ of class $C^{1, 2}$, such that $p_t$, $\nabla p_t$ and $p_t \nabla \log(p_t / \pi)$ decay fast enough at infinity to integrate by parts and to differentiate $\KL(\mu_t \mid \pi)$ under the integral.
Then on that interval

$$
	\frac{\rmd}{\rmd t} \KL(\mu_t \mid \pi) = -\FD(\mu_t \mid \pi).
$$
