---
type: statement
kind: proposition
title: The forward equation of a schedule
---

Let $(\alpha, \beta)$ be a noise schedule, and put

$$
	f(t) \defeq \frac{\dot\alpha_t}{\alpha_t}
$$

and

$$
	g(t)^2 \defeq \frac{\rmd \beta_t^2}{\rmd t} - 2 f(t) \beta_t^2.
$$

Then $g^2 \ge 0$, and the solution of $\rmd \bfx_t = f(t) \bfx_t \, \rmd t + g(t) \, \rmd \bfw_t$ started from $\bfx_0$ has the transition law $\calN(\alpha_t x, \beta_t^2 I)$ from $(0, x)$ to time $t$.
In particular its marginal laws are the noised data laws of the schedule.
