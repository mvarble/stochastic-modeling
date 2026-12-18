---
type: statement
kind: lemma
title: Conditional expectation as least-squares regression
---

Let $\bfx$ be an uncertain quantity in $\bbX$ and $\bfy$ a square-integrable one in $\bbR^k$, and let $m : \bbX \to \bbR^k$ be measurable with $m(\bfx) = \EE[\bfy \mid \bfx]$ almost surely.
For every measurable $f : \bbX \to \bbR^k$ with $\EE \abs{f(\bfx)}^2 < \infty$,

$$
	\EE \abs{f(\bfx) - \bfy}^2 = \EE \abs{f(\bfx) - m(\bfx)}^2 + \EE \abs{m(\bfx) - \bfy}^2.
$$

In particular $m$ minimises $f \mapsto \EE \abs{f(\bfx) - \bfy}^2$, and every minimiser agrees with $m$ almost everywhere for the law of $\bfx$.
