---
type: statement
kind: definition
title: Fisher divergence
---

Let $\mu(\rmd x) = p(x) \, \rmd x$ and $\pi(\rmd x) = q(x) \, \rmd x$ with $p$ and $q$ positive and $C^1$.
The *relative Fisher information*, or *Fisher divergence*, of $\mu$ with respect to $\pi$ is

$$
	\FD(\mu \mid \pi) \defeq \int \abs{\nabla \log p(x) - \nabla \log q(x)}^2 \, \mu(\rmd x).
$$
