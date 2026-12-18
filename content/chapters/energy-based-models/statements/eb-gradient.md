---
type: statement
kind: proposition
title: The gradient of the likelihood
---

Let $(\mu_\theta)$ be an energy-based model, and $\mu_\star$ a law with $\int \abs{E_\theta} \, \rmd \mu_\star < \infty$.
Suppose that $\theta \mapsto E_\theta(x)$ is $C^1$ for every $x$, and that every $\theta_0$ has a neighbourhood $N$ and a function $G$ with $\sup_{\theta \in N} \abs{\nabla_\theta E_\theta} \le G$, $\int G \, \rmd \mu_\star < \infty$ and $\int G \, \sup_{\theta \in N} e^{-E_\theta} \, \rmd x < \infty$.
Then $\ell(\theta) \defeq \int E_\theta \, \rmd \mu_\star + \log Z(\theta)$ is $C^1$, and

$$
	\nabla \ell(\theta) = \int \nabla_\theta E_\theta \, \rmd \mu_\star - \int \nabla_\theta E_\theta \, \rmd \mu_\theta.
$$
