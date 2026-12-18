---
type: statement
kind: proposition
title: Change of variables for densities
---

Let $U, V \subseteq \bbR^d$ be open, $f : U \to V$ a $C^1$ diffeomorphism, and $\mu(\rmd x) = p(x) \, \rmd x$ a law on $U$.
Then $f \push \mu$ has the density

$$
	y \mapsto p\big(f^\inv(y)\big) \abs{\det D f^\inv(y)} = \frac{p\big(f^\inv(y)\big)}{\abs{\det D f\big(f^\inv(y)\big)}}
$$

on $V$.
Equivalently, if $\bfx$ has density $p_{\bfx}$ and $\bfy = f(\bfx)$, then $\log p_{\bfy}(f(x)) = \log p_{\bfx}(x) - \log \abs{\det D f(x)}$ for almost every $x$.
