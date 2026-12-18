---
type: statement
kind: example
title: The empirical loss is minimised by memorisation
---

Replace $\mu_0$ in [%full](statement:sm-multilevel) by the empirical law $\frac{1}{n} \sum_{i = 1}^n \delta_{x_i}$ of a sample, and take $\alpha_t = e^{-\theta t}$ and $\beta_t^2 = 1 - \alpha_t^2$.
The minimiser of the loss is the score of $\frac{1}{n} \sum_i \calN(\alpha_t x_i, \beta_t^2 I)$, and the corresponding denoiser is

$$
	\EE[\bfx_0 \mid \bfx_t = x] = \sum_{i = 1}^n r_i(x) \, x_i, \qquad r_i(x) \defeq \frac{\varphi(x; \alpha_t x_i, \beta_t^2 I)}{\sum_j \varphi(x; \alpha_t x_j, \beta_t^2 I)},
$$

a weighted average of the sample points.
Solving the reversed equation of [](eq:tr-reverse-sde) with this score from $\mu_T$ up to time $T - \delta$ produces the noised empirical law at level $\delta$, which tends to the empirical law as $\delta \to 0$.
