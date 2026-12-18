---
type: statement
kind: theorem
title: The form of the entropic optimal coupling
---

Suppose that measurable functions $f$ and $g$ are such that

$$
	\pi^\ast(\rmd x, \rmd y) \defeq e^{(f(x) + g(y) - c(x, y))/\epsilon} \, \mu(\rmd x) \, \nu(\rmd y)
$$

is a coupling of $\mu$ and $\nu$, with $f \in L^1(\mu)$ and $g \in L^1(\nu)$.
Then $\pi^\ast$ is the unique solution of the entropic optimal transport problem, and for every $\pi \in \Cpl(\mu, \nu)$ with finite cost and finite relative entropy,

$$
	\int c \, \rmd \pi + \epsilon \KL(\pi \mid \mu \otimes \nu) = \epsilon \KL(\pi \mid \pi^\ast) + \int f \, \rmd \mu + \int g \, \rmd \nu.
$$
