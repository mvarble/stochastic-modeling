---
type: statement
kind: theorem
title: Denoising score matching
---

In the setting of [%full](statement:sm-tweedie), suppose that $\EE \abs{\bfx_0}^2 < \infty$.
For every measurable vector field $s$ with $\EE \abs{s(\bfx)}^2 < \infty$,

$$
	\EE \Big| s(\bfx) + \frac{\bfz}{\beta} \Big|^2 = \EE \abs{s(\bfx) - \nabla \log p(\bfx)}^2 + C,
$$

where $C \defeq d / \beta^2 - \EE \abs{\nabla \log p(\bfx)}^2$ does not depend on $s$.
In particular the score $\nabla \log p$ is the minimiser of the left side, unique almost everywhere.
