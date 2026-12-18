---
type: statement
kind: theorem
title: The Schrödinger bridge is a diffusion
---

In the setting of [%full](statement:sb-static), suppose the optimal coupling has the form of [%full](statement:sb-structure), and let $b$ be the function defined in the proof below.
Then $\rmP^\ast$ is the h-transform of $\rmR$ by $h(t, x) \defeq \EE^{\rmR}[b(\bfx_1) \mid \bfx_t = x]$: wherever $h$ satisfies the hypotheses of [%full](statement:cd-conditioning), under $\rmP^\ast$ the process solves

$$
	\rmd \bfx_t = \epsilon \nabla \log h(t, \bfx_t) \, \rmd t + \sqrt{\epsilon} \, \rmd \tilde\bfw_t, \qquad \bfx_0 \sim \mu.
$$
