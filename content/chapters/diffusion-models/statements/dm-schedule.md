---
type: statement
kind: definition
title: Noise schedule
---

A *noise schedule* on $[0, T]$ is a pair of $C^1$ functions $\alpha, \beta : [0, T] \to [0, \infty)$ with $\alpha > 0$, $\alpha_0 = 1$, $\beta_0 = 0$, $\beta_t > 0$ for $t > 0$, and $\kappa_t \defeq \beta_t / \alpha_t$ strictly increasing.
Given a data law $\mu_0$, the *noised data laws* are the laws $\mu_t$ of

$$
	\bfx_t \defeq \alpha_t \bfx_0 + \beta_t \bfz, \qquad \bfx_0 \sim \mu_0, \quad \bfz \sim \calN(0, I) \text{ independent of } \bfx_0,
$$

and the Gaussian kernel $\mu_{\bfx_t \mid \bfx_0}(\cdot \mid x) = \calN(\alpha_t x, \beta_t^2 I)$ is the *noising kernel*.
