---
type: statement
kind: theorem
title: The Schrödinger bridge is entropic transport plus Brownian bridges
---

Suppose that $\nu$ has a density $q$ with $\int q \abs{\log q} \, \rmd y < \infty$, and that $\mu$ and $\nu$ have finite second moments.
Let $\pi^\ast$ be the solution of entropic optimal transport between $\mu$ and $\nu$ with cost $\frac{1}{2} \abs{x - y}^2$ and parameter $\epsilon$, and let $\rmR^{x y}$ be the Brownian bridge of variance $\epsilon$ from $x$ at time $0$ to $y$ at time $1$.
Then the Schrödinger bridge is

$$
	\rmP^\ast = \int \rmR^{x y} \, \pi^\ast(\rmd x, \rmd y).
$$
