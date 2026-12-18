---
type: statement
kind: definition
title: The Langevin diffusion
---

Let $U \in C^2(\bbR^d)$ have a Lipschitz gradient, and suppose $Z \defeq \int e^{-U(x)} \, \rmd x < \infty$.
The law $\pi(\rmd x) \defeq Z^\inv e^{-U(x)} \, \rmd x$ is the *Gibbs law* of the *potential* $U$, and the *Langevin diffusion* for $\pi$ is the solution of

$$
	\rmd \bfx_t = -\nabla U(\bfx_t) \, \rmd t + \sqrt{2} \, \rmd \bfw_t.
$$

Its drift $-\nabla U$ is the score of $\pi$.
