---
type: statement
kind: proposition
title: Linear equations
---

Let $A : [0, T] \to \bbR^{d \times d}$, $c : [0, T] \to \bbR^d$ and $\Sigma : [0, T] \to \bbR^{d \times m}$ be continuous, and let $\Phi(t, s)$ be the fundamental matrix of $\dot x = A(t) x$, the solution of $\partial_t \Phi(t, s) = A(t) \Phi(t, s)$ with $\Phi(s, s) = I$.
The equation $\rmd \bfx_t = \big(A(t) \bfx_t + c(t)\big) \rmd t + \Sigma(t) \, \rmd \bfw_t$ has, for $s \le t$, the Gaussian transition law

$$
	\mu_{\bfx_t \mid \bfx_s}(\cdot \mid x) = \calN\Big(\Phi(t, s) x + \int_s^t \Phi(t, r) c(r) \, \rmd r, \; \int_s^t \Phi(t, r) \Sigma(r) \Sigma(r)^\T \Phi(t, r)^\T \, \rmd r\Big).
$$

If $\bfx_0 \sim \calN(m_0, P_0)$, then $\bfx_t \sim \calN(m_t, P_t)$, where $\dot m_t = A(t) m_t + c(t)$ and $\dot P_t = A(t) P_t + P_t A(t)^\T + \Sigma(t) \Sigma(t)^\T$.
