---
type: statement
kind: definition
title: Relative entropy
---

Let $\mu$ and $\nu$ be probabilities on $(\bbX, \scrX)$.
The *relative entropy* (or *Kullback–Leibler divergence*) of $\mu$ with respect to $\nu$ is

$$
	\KL(\mu \mid \nu) \defeq \int \log \frac{\rmd \mu}{\rmd \nu}(x) \, \mu(\rmd x)
$$

if $\mu \ll \nu$, and $\KL(\mu \mid \nu) \defeq \infty$ otherwise.
For uncertain quantities, $\KL$ of their laws is written the same way.
