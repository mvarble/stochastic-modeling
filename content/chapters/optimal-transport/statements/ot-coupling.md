---
type: statement
kind: definition
title: Coupling, transport problems
---

Let $\mu$ and $\nu$ be probabilities on $\bbR^d$.
A *coupling* of $\mu$ and $\nu$ is a probability $\pi$ on $\bbR^d \times \bbR^d$ whose marginals are $\mu$ and $\nu$; their set is $\Cpl(\mu, \nu)$.
A measurable $T : \bbR^d \to \bbR^d$ with $T \push \mu = \nu$ is a *transport map* from $\mu$ to $\nu$.
For a measurable *cost* $c : \bbR^d \times \bbR^d \to [0, \infty]$, *Monge's problem* is to minimise $\int c(x, T(x)) \, \mu(\rmd x)$ over transport maps, and *Kantorovich's problem* is to minimise $\int c \, \rmd \pi$ over $\pi \in \Cpl(\mu, \nu)$.
