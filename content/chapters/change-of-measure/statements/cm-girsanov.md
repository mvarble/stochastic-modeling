---
type: statement
kind: theorem
title: Girsanov's theorem
---

Let $\bfw$ be a Brownian motion in $\bbR^m$ and $\bfu$ a progressively measurable process in $\bbR^m$ with $\EE \exp\big(\frac{1}{2} \int_0^T \abs{\bfu_t}^2 \, \rmd t\big) < \infty$ (*Novikov's condition*).
Then

$$
	\bfz_t \defeq \exp\Big( \int_0^t \bfu_s \cdot \rmd \bfw_s - \frac{1}{2} \int_0^t \abs{\bfu_s}^2 \, \rmd s \Big)
$$

is a martingale with $\EE \bfz_T = 1$, and under the probability $\rmQ(\rmd \omega) \defeq \bfz_T(\omega) \, \rmP(\rmd \omega)$ the process $\bfw_t - \int_0^t \bfu_s \, \rmd s$, $t \in [0, T]$, is a Brownian motion [Theorem 3.5.1 and Corollary 3.5.13](cite:karatzas1991).
