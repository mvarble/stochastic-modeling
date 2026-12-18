---
type: statement
kind: proposition
title: Likelihood and relative entropy
---

Let $\mu_\star(\rmd x) = p_\star(x) \, \rmd x$ be a law on $\bbR^d$ and $(p_\theta)_{\theta \in \Theta}$ a family of probability densities, and suppose that $\log p_\star$ and every $\log p_\theta$ are $\mu_\star$-integrable.
Then for every $\theta$,

$$
	\int -\log p_\theta(x) \, \mu_\star(\rmd x) = \KL(\mu_\star \mid \mu_\theta) + \int -\log p_\star(x) \, \mu_\star(\rmd x),
$$

where $\mu_\theta(\rmd x) \defeq p_\theta(x) \, \rmd x$.
The last term, the *differential entropy* of $\mu_\star$, does not depend on $\theta$.
