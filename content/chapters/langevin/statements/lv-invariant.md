---
type: statement
kind: proposition
title: The Gibbs law is invariant and reversible
---

The generator of the Langevin diffusion is $L f = \Delta f - \nabla U \cdot \nabla f$.
For $f, g \in C_c^2$,

$$
	\int f \, L g \, \rmd \pi = -\int \nabla f \cdot \nabla g \, \rmd \pi = \int g \, L f \, \rmd \pi,
$$

and $\pi$ is invariant: if $\bfx_0 \sim \pi$ then $\bfx_t \sim \pi$ for every $t$.
