---
type: statement
kind: corollary
title: Conditioning on an observation of the terminal value
---

Let $\bfy$ be an uncertain quantity, conditionally independent of the path $\bfx$ given $\bfx_T$, with a conditional density $p_{\bfy \mid \bfx_T}(y \mid x)$, and put

$$
	p_{\bfy \mid \bfx_t}(y \mid x) \defeq \int p_{\bfy \mid \bfx_T}(y \mid x') \, P_{t, T}(x, \rmd x').
$$

Fix $y$ such that $h(t, x) \defeq p_{\bfy \mid \bfx_t}(y \mid x)$ satisfies the hypotheses of [%full](statement:cd-conditioning) with $g \defeq p_{\bfy \mid \bfx_T}(y \mid \cdot)$.
Then the conditional law of the path given $\bfy = y$ is, on $[0, T)$, the law of the solution of

$$
	\rmd \bfx_t = \big( b_t(\bfx_t) + a_t(\bfx_t) \nabla_x \log p_{\bfy \mid \bfx_t}(y \mid \bfx_t) \big) \rmd t + \sigma_t(\bfx_t) \, \rmd \tilde\bfw_t,
$$

with initial law $\mu_{\bfx_0 \mid \bfy}(\rmd x \mid y) \propto p_{\bfy \mid \bfx_0}(y \mid x) \, \mu_{\bfx_0}(\rmd x)$.
