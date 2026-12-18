---
type: statement
kind: lemma
title: Projection onto a marginal constraint
---

Let $\pi$ be a probability on $\bbR^d \times \bbR^d$ with first marginal $\pi_1$, and let $\mu \ll \pi_1$ with $\KL(\mu \mid \pi_1) < \infty$.
Among probabilities $\pi'$ with first marginal $\mu$, the relative entropy $\KL(\pi' \mid \pi)$ is minimised uniquely by

$$
	\pi'(\rmd x, \rmd y) = \frac{\rmd \mu}{\rmd \pi_1}(x) \, \pi(\rmd x, \rmd y),
$$

and the minimum is $\KL(\mu \mid \pi_1)$.
