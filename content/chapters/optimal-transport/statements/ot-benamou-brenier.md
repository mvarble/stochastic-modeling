---
type: statement
kind: theorem
title: Benamou–Brenier
---

Let $\mu, \nu \in \Prob_2(\bbR^d)$ with $\mu$ having a density.
Call a pair $(\mu_t, v_t)_{t \in [0, 1]}$ *admissible* if it solves the continuity equation with $\mu_0 = \mu$ and $\mu_1 = \nu$.
Then

$$
	\Wass_2(\mu, \nu)^2 = \min \Big\{ \int_0^1 \int \abs{v_t}^2 \, \rmd \mu_t \, \rmd t : (\mu_t, v_t) \text{ admissible} \Big\},
$$

and the minimum is attained by the displacement interpolation.
The inequality $\ge$ is proved below for fields satisfying the hypotheses of [%full](statement:ce-uniqueness), and holds for all admissible pairs [](cite:benamou2000) [Chapter 8](cite:ambrosio2008).
