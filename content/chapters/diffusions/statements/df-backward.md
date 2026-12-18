---
type: statement
kind: theorem
title: Kolmogorov's backward equation
---

Under the hypotheses of [%full](statement:df-existence), let $g$ be a bounded measurable function, and let $u \in C^{1, 2}([0, T) \times \bbR^d) \cap C([0, T] \times \bbR^d)$ be bounded, with $\nabla u^\T \sigma$ bounded on $[0, t] \times \bbR^d$ for every $t < T$, and solve

$$
	\partial_t u + L_t u = 0 \quad \text{on } [0, T) \times \bbR^d, \qquad u(T, \cdot) = g.
$$

Then $u(t, \bfx_t) = \EE[g(\bfx_T) \mid \bfx_t]$ almost surely for every $t \in [0, T]$, and $u(t, x) = P_{t, T} g(x)$ for every $(t, x)$.
