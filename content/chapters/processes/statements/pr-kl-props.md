---
type: statement
kind: theorem
title: Properties of relative entropy
---

Let $\mu$ and $\nu$ be probabilities on a standard Borel space.

1. *Positivity*: $\KL(\mu \mid \nu) \ge 0$, with equality if and only if $\mu = \nu$.
2. *Chain rule*: if $\mu = \mu_{\bfx \bfy}$ and $\nu = \nu_{\bfx \bfy}$ are laws on a product $\bbX \times \bbY$ of standard Borel spaces, with marginals $\mu_{\bfx}$, $\nu_{\bfx}$ and regular conditional laws $\mu_{\bfy \mid \bfx}$, $\nu_{\bfy \mid \bfx}$, then

   $$
   	\KL(\mu \mid \nu) = \KL(\mu_{\bfx} \mid \nu_{\bfx}) + \int \KL\big(\mu_{\bfy \mid \bfx}(\cdot \mid x) \mid \nu_{\bfy \mid \bfx}(\cdot \mid x)\big) \, \mu_{\bfx}(\rmd x).
   $$

3. *Data processing*: for every measurable map $f$, $\KL(f \push \mu \mid f \push \nu) \le \KL(\mu \mid \nu)$.
