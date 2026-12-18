---
type: statement
kind: example
title: Exponential families
---

Let $E_\theta(x) = \theta \cdot T(x)$ for a measurable $T : \bbR^d \to \bbR^k$, with $\Theta$ the interior of the set where $Z$ is finite, and suppose the hypotheses of [%full](statement:eb-gradient) hold.
Then $\ell$ is convex, with Hessian $\nabla^2 \ell(\theta) = \Cov_{\mu_\theta}(T)$, and $\theta$ minimises $\ell$ if and only if

$$
	\int T \, \rmd \mu_\theta = \int T \, \rmd \mu_\star.
$$
