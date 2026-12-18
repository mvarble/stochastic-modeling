---
type: statement
kind: theorem
title: Wasserstein error of a learned flow
---

In the setting of [%full](statement:fm-generation), let $u : [0, 1] \times \bbR^d \to \bbR^d$ be continuous, with $u_t$ Lipschitz with constant $L_t$ and $\sup_t L_t < \infty$, and let $\hat\mu \defeq \Phi^u_{1, 0} \push \mu_1$, where $\Phi^u$ is the flow of $u$.
Then

$$
	\Wass_2(\mu_0, \hat\mu)^2 \le \exp\Big( 2 \int_0^1 L_t \, \rmd t \Big) \int_0^1 \EE \abs{u_t(\bfx_t) - v_t(\bfx_t)}^2 \, \rmd t.
$$
