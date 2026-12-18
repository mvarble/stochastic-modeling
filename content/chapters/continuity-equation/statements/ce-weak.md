---
type: statement
kind: definition
title: The continuity equation
---

Let $(\mu_t)_{t \in [0, T]}$ be probabilities on $\bbR^d$, continuous in $t$ for the weak topology, and $v$ a measurable vector field with $\int_0^T \int \abs{v_t} \, \rmd \mu_t \, \rmd t < \infty$.
The pair *solves the continuity equation*

$$
	\partial_t \mu_t + \divg(\mu_t v_t) = 0
$$

if for every $f \in C_c^1(\bbR^d)$ the function $t \mapsto \int f \, \rmd \mu_t$ is absolutely continuous with

$$
	\frac{\rmd}{\rmd t} \int f \, \rmd \mu_t = \int \nabla f \cdot v_t \, \rmd \mu_t \quad \text{for almost every } t.
$$

Then $v$ is said to *generate* the curve $(\mu_t)$.
