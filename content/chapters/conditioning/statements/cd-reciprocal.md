---
type: statement
kind: proposition
title: Mixtures of bridges
---

Let $\rmP$ be a law on $\Path([0, T]; \bbR^d)$, $\pi_{\rmP}$ the joint law of $(\bfx_0, \bfx_T)$ under it, and $\rmP^{x y}$ a regular conditional law of the path given $(\bfx_0, \bfx_T) = (x, y)$.

1. $\rmP = \int \rmP^{x y} \, \pi_{\rmP}(\rmd x, \rmd y)$.
2. For every probability $\pi$ on $\bbR^d \times \bbR^d$, the law $\rmQ \defeq \int \rmP^{x y} \, \pi(\rmd x, \rmd y)$ satisfies $\KL(\rmQ \mid \rmP) = \KL(\pi \mid \pi_{\rmP})$.
3. If $\rmQ = f(\bfx_0) g(\bfx_T) \, \rmP$ for nonnegative measurable $f$ and $g$, then $\rmQ$ has the same bridges as $\rmP$.
