---
type: statement
kind: definition
title: The unadjusted Langevin algorithm
---

For a *step size* $h > 0$ and independent $\bfxi_0, \bfxi_1, \dots \sim \calN(0, I)$, independent of $\bfx_0$, the *unadjusted Langevin algorithm* is the Markov chain

$$
	\bfx_{k+1} = \bfx_k - h \nabla U(\bfx_k) + \sqrt{2 h} \, \bfxi_k,
$$

the Euler–Maruyama discretisation of the Langevin diffusion.
