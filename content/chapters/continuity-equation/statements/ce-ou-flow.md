---
type: statement
kind: example
title: The probability flow of the Ornstein–Uhlenbeck process
---

Let $\bfx$ be the Ornstein–Uhlenbeck process of [%full](statement:df-ou) with $\bfx_0 \sim \calN(m, s^2 I)$, $s > 0$, and put $\alpha_t \defeq e^{-\theta t}$, $\beta_t^2 \defeq 1 - \alpha_t^2$ and $\gamma_t \defeq \alpha_t^2 s^2 + \beta_t^2$.
Its probability flow is

$$
	\Phi_{0, t}(x) = \alpha_t m + \frac{\gamma_t^{1/2}}{s} (x - m).
$$
