---
type: statement
kind: theorem
title: Flows of Lipschitz vector fields
---

Let $v : [0, T] \times \bbR^d \to \bbR^d$ be continuous, with $\abs{v_t(x) - v_t(y)} \le K \abs{x - y}$ for all $t$, $x$, $y$.
For every $s \in [0, T]$ and $x \in \bbR^d$ the equation $\dot x_t = v_t(x_t)$ has a unique solution on $[0, T]$ with $x_s = x$.
Writing $\Phi_{s, t}(x)$ for its value at time $t$, each $\Phi_{s, t}$ is a homeomorphism of $\bbR^d$ with inverse $\Phi_{t, s}$, and $\abs{\Phi_{s, t}(x) - \Phi_{s, t}(y)} \le e^{K \abs{t - s}} \abs{x - y}$.
If $v_t$ is $C^1$ in $x$ with $D v$ continuous, each $\Phi_{s, t}$ is a $C^1$ diffeomorphism.
