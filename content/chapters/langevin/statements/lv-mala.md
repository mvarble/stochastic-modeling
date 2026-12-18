---
type: statement
kind: proposition
title: The Metropolis-adjusted Langevin algorithm
---

Let $q(x, y) \defeq \varphi\big(y; x - h \nabla U(x), 2 h I\big)$ be the density of one step of the unadjusted algorithm from $x$, and put

$$
	\alpha(x, y) \defeq \min\Big\{ 1, \frac{e^{-U(y)} q(y, x)}{e^{-U(x)} q(x, y)} \Big\}.
$$

The chain that proposes $\bfy \sim q(\bfx_k, \cdot)$ and sets $\bfx_{k+1} \defeq \bfy$ with probability $\alpha(\bfx_k, \bfy)$, and $\bfx_{k+1} \defeq \bfx_k$ otherwise, has $\pi$ as an invariant law, and is reversible with respect to it.
