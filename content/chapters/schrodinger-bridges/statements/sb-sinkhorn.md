---
type: statement
kind: proposition
title: The Sinkhorn algorithm
---

Let $\mu$ and $\nu$ be probability vectors with positive entries on finite sets $\{x_i\}$ and $\{y_j\}$, and put $K_{ij} \defeq e^{-c(x_i, y_j)/\epsilon}$.
Starting from $w^{(0)} \defeq \ind$, define

$$
	u^{(n+1)} \defeq \mu \oslash \big(K w^{(n)}\big)
$$

and

$$
	w^{(n+1)} \defeq \nu \oslash \big(K^\T u^{(n+1)}\big),
$$

with $\oslash$ the entrywise quotient.
Then the coupling $\pi^{(n)} \defeq \diag(u^{(n)}) K \diag(w^{(n)})$ converges, linearly in $n$, to the entropic optimal coupling of $\mu$ and $\nu$.
