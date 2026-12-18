---
type: statement
kind: definition
title: Entropic optimal transport
---

Let $\mu$ and $\nu$ be probabilities on $\bbR^d$, $c$ a measurable cost, and $\epsilon > 0$.
The *entropic optimal transport* problem is to minimise

$$
	\int c \, \rmd \pi + \epsilon \KL(\pi \mid \mu \otimes \nu)
$$

over $\pi \in \Cpl(\mu, \nu)$.
