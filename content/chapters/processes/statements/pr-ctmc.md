---
type: statement
kind: example
title: Markov chains in continuous time
---

Let $S$ be a finite set and $Q \in \bbR^{S \times S}$ a matrix with nonnegative off-diagonal entries and rows summing to zero.
Then $P_t \defeq e^{t Q}$ is a semigroup of transition matrices, there is a time-homogeneous Markov process on $S$ with these transition kernels, and its generator is $Q$, acting on functions $f \in \bbR^S$ as $Q f(i) = \sum_{j \ne i} Q_{ij} \big(f(j) - f(i)\big)$.
The entry $Q_{ij}$ is the *rate* of jumps from $i$ to $j$.
