---
type: statement
kind: theorem
title: Markovian projection of a mixture of bridges
---

Let $\pi$ be a coupling of $\mu_0$ and $\mu_1$ with finite second moments, let $\epsilon > 0$, let $\rmP \defeq \int \rmR^{x y} \, \pi(\rmd x, \rmd y)$ be the mixture of Brownian bridges of variance $\epsilon$ on $[0, 1]$, and let $\mu_t$ be its marginal laws.
Let $b : [0, 1) \times \bbR^d \to \bbR^d$ be measurable with

$$
	b_t(\bfx_t) = \EE\Big[ \frac{\bfx_1 - \bfx_t}{1 - t} \Bigm| \bfx_t \Big] \quad \text{almost surely, for every } t \in [0, 1).
$$

Suppose that for every $t' < 1$ the weak forward equation of $\rmd \bfy_t = b_t(\bfy_t) \, \rmd t + \sqrt{\epsilon} \, \rmd \bfw_t$ has at most one solution on $[0, t']$ with initial law $\mu_0$, as when $b$ is bounded and Lipschitz there, by [%full](statement:df-fp-uniqueness).
Then the solution $\bfy$ of that equation with $\bfy_0 \sim \mu_0$ has law $\mu_t$ at every time $t \in [0, 1)$.
