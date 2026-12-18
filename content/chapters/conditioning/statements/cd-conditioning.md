---
type: statement
kind: theorem
title: Reweighting by a function of the terminal value
---

Let $g \ge 0$ be bounded and measurable with $\EE g(\bfx_T) > 0$, and put $h(t, x) \defeq P_{t, T} g(x)$.
Suppose that $h$ is positive, belongs to $C^{1, 2}([0, T) \times \bbR^d)$, and satisfies the boundedness hypothesis of [%full](statement:cd-h-transform).
Then the law

$$
	\rmQ(\rmd \omega) \defeq \frac{g(\bfx_T(\omega))}{\EE g(\bfx_T)} \, \rmP(\rmd \omega)
$$

agrees on each $\scrF_t$, $t < T$, with the h-transform of [%full](statement:cd-h-transform).
In particular, under $\rmQ$ the process solves the equation of that theorem on $[0, T)$.
