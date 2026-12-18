---
type: statement
kind: proposition
title: Langevin dynamics at a temperature
---

Let $\epsilon > 0$, let $V \in C^2(\bbR^d)$ have a Lipschitz gradient, and suppose $Z_\epsilon \defeq \int e^{-V / \epsilon} \, \rmd x < \infty$.
The law $\pi_\epsilon(\rmd x) \defeq Z_\epsilon^\inv e^{-V(x) / \epsilon} \, \rmd x$ is invariant for

$$
	\rmd \bfx_t = -\nabla V(\bfx_t) \, \rmd t + \sqrt{2 \epsilon} \, \rmd \bfw_t.
$$

For a law $\rho$ with density, also written $\rho$, the *free energy* $F_\epsilon(\rho) \defeq \int V \, \rmd \rho + \epsilon \int \rho \log \rho \, \rmd x$ satisfies $F_\epsilon(\rho) = \epsilon \KL(\rho \mid \pi_\epsilon) - \epsilon \log Z_\epsilon$, and under the regularity hypotheses of [%full](statement:lv-dissipation) the law $\mu_t$ of $\bfx_t$, with density $p_t$, satisfies

$$
	\frac{\rmd}{\rmd t} F_\epsilon(\mu_t) = -\int \abs{\nabla V + \epsilon \nabla \log p_t}^2 \, \rmd \mu_t.
$$
