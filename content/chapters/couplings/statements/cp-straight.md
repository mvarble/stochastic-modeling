---
type: statement
kind: definition
title: Straight flow
---

A continuous vector field $v$ on $[0, 1] \times \bbR^d$ with flow $\Phi$ is *straight* if each trajectory is a segment traversed at constant speed, that is, if

$$
	\Phi_{0, t}(x) = x + t \big( \Phi_{0, 1}(x) - x \big)
$$

for every $x$ and $t \in [0, 1]$.
Equivalently, $v_t(\Phi_{0, t}(x))$ does not depend on $t$.
