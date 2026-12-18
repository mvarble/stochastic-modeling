---
type: statement
kind: theorem
title: Existence, uniqueness and the Markov property
---

Suppose that $b$ and $\sigma$ are continuous, and that for some $K$ and all $t$, $x$, $y$,

$$
	\abs{b_t(x) - b_t(y)} + \abs{\sigma_t(x) - \sigma_t(y)} \le K \abs{x - y}
$$

and

$$
	\abs{b_t(x)} + \abs{\sigma_t(x)} \le K (1 + \abs{x}).
$$

Then for every initial value with $\EE \abs{\bfx_0}^2 < \infty$ the equation has a strong solution, unique up to indistinguishability, with $\EE \sup_{t \le T} \abs{\bfx_t}^2 < \infty$ [Theorem 5.2.9](cite:karatzas1991).
The solution is a Markov process whose transition kernel $P_{s, t}(x, \cdot)$ is the law at time $t$ of the solution started at time $s$ from $x$ [§7.1](cite:oksendal2003).
