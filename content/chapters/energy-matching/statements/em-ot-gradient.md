---
type: statement
kind: proposition
title: The velocity of a displacement interpolation is a gradient
---

In the setting of [%full](statement:ot-displacement), with $T = \nabla \phi$ for a convex $\phi$, put $\psi_t \defeq (1 - t) \abs{x}^2 / 2 + t \phi$ for $t \in (0, 1)$.
Then on the image of $T_t$ the field $v_t$ of that proposition is the gradient of

$$
	y \mapsto \frac{1}{t} \Big( \frac{\abs{y}^2}{2} - \psi_t^\ast(y) \Big),
$$

where $\psi_t^\ast$ is the convex conjugate of $\psi_t$.
