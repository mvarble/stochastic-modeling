---
type: statement
kind: theorem
title: Score matching
---

Let $\bfx$ have a positive $C^1$ density $p$ on $\bbR^d$, and let $s$ be a $C^1$ vector field.
Suppose that $\abs{s}^2 p$, $\abs{\nabla \log p}^2 p$ and $\abs{\divg s} \, p$ are integrable, and that $\int_{\partial B_R} p \abs{s} \, \rmd S \to 0$ along some sequence $R \to \infty$, where $B_R$ is the ball of radius $R$ about the origin.
Then

$$
	\EE \abs{s(\bfx) - \nabla \log p(\bfx)}^2 = \EE\Big[ \abs{s(\bfx)}^2 + 2 \divg s(\bfx) \Big] + \EE \abs{\nabla \log p(\bfx)}^2,
$$

and the last term does not depend on $s$.
