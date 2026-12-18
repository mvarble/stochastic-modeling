---
type: statement
kind: example
title: Reversed Ornstein–Uhlenbeck process
---

Let $\bfx$ be the Ornstein–Uhlenbeck process of [%full](statement:df-ou) with $\bfx_0 \sim \calN(m, s_0^2 I)$, $s_0 > 0$, and put $\alpha_t \defeq e^{-\theta t}$ and $\gamma_t \defeq \alpha_t^2 s_0^2 + 1 - \alpha_t^2$.
Its time reversal solves

$$
	\rmd \bar\bfx_s = \Big( \theta \bar\bfx_s - \frac{2 \theta}{\gamma_{T - s}} \big( \bar\bfx_s - \alpha_{T - s} m \big) \Big) \rmd s + \sqrt{2 \theta} \, \rmd \bar\bfw_s.
$$

In particular, if $\bfx_0 \sim \calN(0, I)$, the reversed process is again an Ornstein–Uhlenbeck process with the same parameter, and the path law of $\bfx$ on $[0, T]$ is invariant under reversal of time.
