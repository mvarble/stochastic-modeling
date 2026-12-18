---
type: statement
kind: proposition
title: Tweedie's formula
---

Let $\bfx = \alpha \bfx_0 + \beta \bfz$ with $\bfz \sim \calN(0, I)$ independent of $\bfx_0$, $\alpha, \beta > 0$, and let $p$ be the density of $\bfx$.
For every $x \in \bbR^d$,

$$
	\nabla \log p(x) = -\frac{1}{\beta} \EE[\bfz \mid \bfx = x] = \frac{\alpha \EE[\bfx_0 \mid \bfx = x] - x}{\beta^2},
$$

where the conditional expectations are taken under the version of the conditional law of $\bfx_0$ given $\bfx$ that is defined by Bayes' formula.
