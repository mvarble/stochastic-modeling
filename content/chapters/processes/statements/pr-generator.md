---
type: statement
kind: definition
title: Generator
---

Let $(P_t)_{t \ge 0}$ be the transition semigroup of a time-homogeneous Markov process.
A bounded measurable $f$ is in the *domain* of the *generator* $L$ if the limit

$$
	L f \defeq \lim_{t \downarrow 0} \frac{P_t f - f}{t}
$$

exists uniformly on $\bbR^d$.
For a process that is not time-homogeneous, the generator $L_t$ at time $t$ is defined in the same way from $P_{t, t + h}$ as $h \downarrow 0$.
