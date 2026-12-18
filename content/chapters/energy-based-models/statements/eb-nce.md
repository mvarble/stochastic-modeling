---
type: statement
kind: theorem
title: Noise-contrastive estimation
---

Let $\mu_\star$ have a positive density $p_\star$ and the noise $\nu$ a positive density $q$, with $\int p_\star \abs{\log(p_\star / q)} \, \rmd x$ and $\int q \abs{\log(p_\star / q)} \, \rmd x$ finite.
Among measurable functions $h$, the logistic loss

$$
	\frac{1}{2} \int \log\big( 1 + e^{-h} \big) \, \rmd \mu_\star + \frac{1}{2} \int \log\big( 1 + e^{h} \big) \, \rmd \nu
$$

is minimised exactly by $h = \log(p_\star / q)$, almost everywhere.
Consequently, among classifiers of the form $h = -E - c - \log q$ with a function $E$ and a number $c$, the minimisers are those with $e^{-E(x) - c} = p_\star(x)$ almost everywhere, and $e^{-E - c}$ is then normalised.
