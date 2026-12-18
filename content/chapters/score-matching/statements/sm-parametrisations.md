---
type: statement
kind: corollary
title: Score, noise and data prediction
---

In the setting of [%full](statement:sm-dsm), to a vector field $s$ associate the *noise predictor* $\hat\bfz \defeq -\beta s(\bfx)$ and the *denoiser* $\hat\bfx_0 \defeq (\bfx + \beta^2 s(\bfx)) / \alpha$.
Then

$$
	\EE \abs{\hat\bfz - \bfz}^2 = \beta^2 \, \EE \Big| s(\bfx) + \frac{\bfz}{\beta} \Big|^2
$$

and

$$
	\EE \abs{\hat\bfx_0 - \bfx_0}^2 = \frac{\beta^4}{\alpha^2} \, \EE \Big| s(\bfx) + \frac{\bfz}{\beta} \Big|^2.
$$

So the three losses have the same minimisers, which are the score, $\EE[\bfz \mid \bfx]$ and $\EE[\bfx_0 \mid \bfx]$ respectively.
