---
type: statement
kind: definition
title: Markov process
---

Let $(\scrF_t)$ be a filtration and $(P_{s, t})_{0 \le s \le t \le T}$ a family of probability kernels on $\bbR^d$.
An adapted process $\bfx$ is a *Markov process* with *transition kernels* $P_{s, t}$ if for all $s \le t$ and every bounded measurable $f$,

$$
	\EE\big[f(\bfx_t) \mid \scrF_s\big] = P_{s, t} f(\bfx_s) \quad \text{almost surely}.
$$
