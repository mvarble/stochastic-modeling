---
type: statement
kind: definition
title: The Wasserstein distance
---

Let $\Prob_2(\bbR^d)$ be the set of probabilities with finite second moment.
For $\mu, \nu \in \Prob_2(\bbR^d)$, the *quadratic Wasserstein distance* is

$$
	\Wass_2(\mu, \nu) \defeq \Big( \inf_{\pi \in \Cpl(\mu, \nu)} \int \abs{x - y}^2 \, \pi(\rmd x, \rmd y) \Big)^{1/2}.
$$
