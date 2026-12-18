---
type: statement
kind: example
title: Gaussian interpolants are diffusion models
---

Let $(\alpha, \beta)$ be a noise schedule on $[0, 1]$, let $\mu_1 = \calN(0, I)$, and let $\pi = \mu_0 \otimes \mu_1$, so that $\bfx_t = \alpha_t \bfx_0 + \beta_t \bfz$ with $\bfz \defeq \bfx_1$.
Then for $t \in (0, 1]$ the marginal velocity of the interpolant $I_t(x, y) = \alpha_t x + \beta_t y$ is the probability-flow velocity of the schedule, given in [%full](statement:dm-velocity).
