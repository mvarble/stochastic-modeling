---
type: statement
kind: proposition
title: The probability flow in the noise-to-signal coordinates
---

Let $(\alpha, \beta)$ be a noise schedule with $\kappa = \beta / \alpha$ of class $C^1$ and $\dot\kappa > 0$ on $(0, T]$, and let $x_t$ solve the probability flow $\dot x_t = v_t(x_t)$ on $(0, T]$.
Then $y_t \defeq x_t / \alpha_t$, as a function of $\kappa = \kappa_t$, solves

$$
	\frac{\rmd y}{\rmd \kappa} = \EE[\bfz \mid \bfx_t = \alpha_t y].
$$

If $\mu_0$ is a point mass, the solutions are straight lines in the $(\kappa, y)$ plane, and the Euler scheme in $\kappa$ solves the equation exactly.
