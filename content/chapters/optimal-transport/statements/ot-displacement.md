---
type: statement
kind: proposition
title: Displacement interpolation
---

In the setting of [%full](statement:ot-brenier), put $T_t \defeq (1 - t) \id + t T$ and $\mu_t \defeq T_t \push \mu$ for $t \in [0, 1]$.

1. $(\mu_t)$ is a constant-speed geodesic: $\Wass_2(\mu_s, \mu_t) = \abs{t - s} \, \Wass_2(\mu, \nu)$.
2. *Paths do not cross*: for $t \in [0, 1)$, $T_t$ is injective on the set where $\nabla \phi$ is defined, and $\abs{T_t(x) - T_t(y)} \ge (1 - t) \abs{x - y}$.
3. The field $v_t \defeq (T - \id) \circ T_t^\inv$, defined on the image of $T_t$, generates $(\mu_t)_{t \in [0, 1)}$, and $\int \abs{v_t}^2 \, \rmd \mu_t = \Wass_2(\mu, \nu)^2$ for every $t$.
