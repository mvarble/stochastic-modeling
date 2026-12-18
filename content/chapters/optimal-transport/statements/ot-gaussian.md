---
type: statement
kind: proposition
title: Optimal transport between Gaussians
---

Let $\mu = \calN(m_\mu, \Sigma_\mu)$ and $\nu = \calN(m_\nu, \Sigma_\nu)$ with $\Sigma_\mu \succ 0$ and $\Sigma_\nu \succ 0$, and put

$$
	A \defeq \Sigma_\mu^{-1/2} \big( \Sigma_\mu^{1/2} \Sigma_\nu \Sigma_\mu^{1/2} \big)^{1/2} \Sigma_\mu^{-1/2}.
$$

The optimal transport map is $T(x) = m_\nu + A (x - m_\mu)$, and

$$
	\Wass_2(\mu, \nu)^2 = \abs{m_\mu - m_\nu}^2 + \tr\Big( \Sigma_\mu + \Sigma_\nu - 2 \big( \Sigma_\mu^{1/2} \Sigma_\nu \Sigma_\mu^{1/2} \big)^{1/2} \Big).
$$
