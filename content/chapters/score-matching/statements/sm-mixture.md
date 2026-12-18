---
type: statement
kind: example
title: Noised Gaussian mixtures
---

Let $\mu_0 = \sum_i w_i \calN(m_i, s_i^2)$ be a mixture of Gaussians on $\bbR$ and put $v_i \defeq \alpha^2 s_i^2 + \beta^2$.
The law of $\bfx = \alpha \bfx_0 + \beta \bfz$ is $\sum_i w_i \calN(\alpha m_i, v_i)$, and

$$
	\EE[\bfx_0 \mid \bfx = x] = \sum_i r_i(x) \Big( m_i + \frac{\alpha s_i^2}{v_i} (x - \alpha m_i) \Big), \qquad r_i(x) \defeq \frac{w_i \varphi(x; \alpha m_i, v_i)}{\sum_j w_j \varphi(x; \alpha m_j, v_j)}.
$$

The score of the noised law follows from Tweedie's formula.
