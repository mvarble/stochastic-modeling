---
type: statement
kind: definition
title: Interpolant
---

Let $\mu_0$ and $\mu_1$ be laws on $\bbR^d$, the *data law* and the *reference law*, and let $\pi$ be a coupling of them, as in [%full](statement:ot-coupling).
An *interpolation map* is a map $I : [0, 1] \times \bbR^d \times \bbR^d \to \bbR^d$, written $I_t(x, y)$, which is continuous, $C^1$ in $t$, and satisfies $I_0(x, y) = x$ and $I_1(x, y) = y$.
With $(\bfx_0, \bfx_1) \sim \pi$, the process $\bfx_t \defeq I_t(\bfx_0, \bfx_1)$ is the *interpolant*, and its marginal laws $\mu_t$ interpolate between $\mu_0$ and $\mu_1$.
