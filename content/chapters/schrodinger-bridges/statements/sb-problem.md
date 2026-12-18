---
type: statement
kind: definition
title: The Schrödinger problem
---

Let $\epsilon > 0$, let $\mu$ and $\nu$ be probabilities on $\bbR^d$, and let $\rmR$ be the law on $\Path([0, 1]; \bbR^d)$ of $\bfx_t = \bfx_0 + \sqrt{\epsilon} \, \bfw_t$ with $\bfx_0 \sim \mu$ independent of $\bfw$.
The *Schrödinger problem* is to minimise $\KL(\rmP \mid \rmR)$ over path laws $\rmP$ whose marginals at times $0$ and $1$ are $\mu$ and $\nu$.
Its solution, when it exists, is the *Schrödinger bridge* from $\mu$ to $\nu$.
