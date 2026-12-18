---
type: statement
kind: definition
title: Generative model
---

Let $\mu$ be a probability on $\bbX$, the *data law*.
A *generative model* for $\mu$ is a probability $\nu$ on a space $\bbZ$ that is easy to sample, the *reference law*, together with a measurable map $g : \bbZ \to \bbX$ such that $g \push \nu$ approximates $\mu$.
A *sample* from the model is $g(\bfz)$ for a quantity $\bfz$ with law $\nu$.
