---
type: statement
kind: definition
title: Energy-based model
---

Let $\Theta \subseteq \bbR^k$ be open, and let $E : \Theta \times \bbR^d \to \bbR$, written $E_\theta(x)$, be measurable with $Z(\theta) \defeq \int e^{-E_\theta(x)} \, \rmd x < \infty$ for every $\theta$.
The *energy-based model* with *energy* $E$ is the statistical model $(\mu_\theta)_{\theta \in \Theta}$ of Gibbs laws

$$
	\mu_\theta(\rmd x) \defeq p_\theta(x) \, \rmd x, \qquad p_\theta(x) \defeq \frac{e^{-E_\theta(x)}}{Z(\theta)},
$$

and $Z(\theta)$ is its *normalising constant*, or *partition function*.
