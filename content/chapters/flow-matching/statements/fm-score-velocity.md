---
type: statement
kind: proposition
title: Velocity and score of a Gaussian interpolant
---

In the setting of [%full](statement:fm-diffusion), for $t \in (0, 1)$,

$$
	v_t(x) = \frac{\dot\alpha_t}{\alpha_t} x + \beta_t \Big( \frac{\dot\alpha_t \beta_t}{\alpha_t} - \dot\beta_t \Big) \nabla \log p_t(x).
$$

The coefficient of the score is $-\alpha_t \beta_t \dot\kappa_t$, where $\kappa = \beta / \alpha$, which is negative; so the score is determined by the velocity, and conversely.
