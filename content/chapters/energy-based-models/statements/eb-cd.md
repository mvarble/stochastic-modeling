---
type: statement
kind: proposition
title: Contrastive divergence
---

In the setting of [%full](statement:eb-gradient), let $K_\theta$ be a Markov kernel on $\bbR^d$ with $\mu_\theta K_\theta = \mu_\theta$, and for $k \ge 1$ put

$$
	g_k(\theta) \defeq \int \nabla_\theta E_\theta \, \rmd \mu_\star - \int \nabla_\theta E_\theta \, \rmd (\mu_\star K_\theta^k).
$$

1. With $\nu \defeq \mu_\star K_\theta^k$ held fixed, $g_k(\theta)$ is the gradient in $\theta$ of the *contrastive divergence* $\KL(\mu_\star \mid \mu_\theta) - \KL(\nu \mid \mu_\theta)$, which is nonnegative and does not involve $Z(\theta)$.
2. If $\mu_\star = \mu_{\theta_\star}$, then $g_k(\theta_\star) = 0$ for every $k$.
3. If $\nabla_\theta E_\theta$ is bounded and $K_\theta^k(x, \cdot) \to \mu_\theta$ in total variation for every $x$, then $g_k(\theta) \to \nabla \ell(\theta)$ as $k \to \infty$.
