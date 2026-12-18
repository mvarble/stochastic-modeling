---
type: statement
kind: corollary
title: Score matching for energies
---

Let $\mu_\star$ satisfy the hypotheses of [%full](statement:sm-implicit) with $s = -\nabla_x E_\theta$, for $E_\theta$ of class $C^2$ in $x$.
Then the score-matching loss of $\mu_\theta$ is, up to a constant that does not depend on $\theta$,

$$
	\int \Big( \abs{\nabla_x E_\theta}^2 - 2 \Delta_x E_\theta \Big) \, \rmd \mu_\star.
$$

For an exponential family $E_\theta = \theta \cdot T$ with $T$ of class $C^2$, it is minimised by the solutions of $A \theta = b$, where $A \defeq \int D T \, D T^\T \, \rmd \mu_\star$ and $b \defeq \int \Delta T \, \rmd \mu_\star$, with $D T$ the $k \times d$ Jacobian matrix and $\Delta T$ the vector of Laplacians of the components.
