---
type: statement
kind: example
title: Two Ornstein–Uhlenbeck processes
---

Let $\bfx^1$ and $\bfx^2$ be Ornstein–Uhlenbeck processes, as in [%full](statement:df-ou), started from the points $m_1$ and $m_2$.
Their laws at time $t > 0$ satisfy

$$
	\KL(\mu^1_t \mid \mu^2_t) = \frac{e^{-2 \theta t}}{2 (1 - e^{-2 \theta t})} \abs{m_1 - m_2}^2,
$$

whereas their path laws on $[0, T]$ are mutually singular, so that the relative entropy between them is infinite.
