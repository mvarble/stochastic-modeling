---
type: statement
kind: proposition
title: The conditional score
---

Let $\bfc$ take values in a finite set, let $(\bfx_0, \bfc)$ be independent of $\bfz$, and let $c$ be a value with $\rmP(\bfc = c) > 0$.
For $t > 0$ put

$$
	\rho_t(c, x) \defeq \int \rmP(\bfc = c \mid \bfx_0 = y) \, \mu_{\bfx_0 \mid \bfx_t}(\rmd y \mid x),
$$

with the posterior law given by Bayes' formula and a version of the conditional probability of $\{\bfc = c\}$ given $\bfx_0$.
Then $\rho_t(c, \cdot)$ is a version of the conditional probability of $\{\bfc = c\}$ given $\bfx_t$, and if it is positive and $C^1$, the conditional law of $\bfx_t$ given $\bfc = c$ has a density with score

$$
	\nabla \log p_t(x) + \nabla_x \log \rho_t(c, x).
$$
