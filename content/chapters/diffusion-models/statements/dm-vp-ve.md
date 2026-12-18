---
type: statement
kind: example
title: Two standard schedules
---

The Ornstein–Uhlenbeck schedule $\alpha_t = e^{-\theta t}$, $\beta_t^2 = 1 - e^{-2 \theta t}$ has $f = -\theta$ and $g^2 = 2 \theta$, and is the process of [%full](statement:df-ou); the reference law is $\calN(0, I)$.
More generally, every schedule with $\alpha_t^2 + \beta_t^2 = 1$ is called *variance preserving*, because $\Var \bfx_t = I$ when $\Var \bfx_0 = I$, and has $g^2 = -2 \dot\alpha_t / \alpha_t$.
The Brownian schedule $\alpha_t = 1$, $\beta_t^2 = \eta(t)$ for an increasing $\eta$ with $\eta(0) = 0$ has $f = 0$ and $g^2 = \dot\eta$, and is called *variance exploding*; its reference law is $\calN(0, \eta(T) I)$.
