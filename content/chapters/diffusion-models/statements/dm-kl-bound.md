---
type: statement
kind: theorem
title: Relative entropy bound for a diffusion model
---

Let $(\alpha, \beta)$ be a noise schedule with $g > 0$ on $(0, T]$, let $\mu_0$ have a finite second moment, and let $\delta \in (0, T)$.
Suppose that the reversed drift of [](eq:dm-reverse) satisfies the hypotheses of [%full](statement:tr-generation) on $[0, T - \delta]$.
Let $s : [\delta, T] \times \bbR^d \to \bbR^d$ be continuous and Lipschitz in $x$ uniformly in $t$, with $s_t - \nabla \log p_t$ bounded, let $\pi$ be a law on $\bbR^d$, and let $\hat\mu$ be the law at time $T - \delta$ of the solution of

$$
	\rmd \bar\bfy_s = \Big( -f(T - s) \bar\bfy_s + g(T - s)^2 s_{T - s}(\bar\bfy_s) \Big) \rmd s + g(T - s) \, \rmd \bar\bfw_s, \qquad \bar\bfy_0 \sim \pi.
$$

Then

$$
	\KL(\mu_\delta \mid \hat\mu) \le \KL(\mu_T \mid \pi) + \frac{1}{2} \int_\delta^T g(t)^2 \, \EE \abs{s_t(\bfx_t) - \nabla \log p_t(\bfx_t)}^2 \, \rmd t.
$$

The integral in the bound equals the loss [](eq:dm-loss) with $\lambda = g^2$ minus a constant that does not depend on $s$.
