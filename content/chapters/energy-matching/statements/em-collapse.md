---
type: statement
kind: proposition
title: Gradient flows collapse
---

Let $V \in C^2(\bbR^d)$ have a Lipschitz gradient and be *coercive*, $V(x) \to \infty$ as $\abs{x} \to \infty$, and let $\Phi_t$ be the flow of $\dot x = -\nabla V(x)$.
For every $x$, every limit point of $\Phi_t(x)$ as $t \to \infty$ is a critical point of $V$.
If the critical points of $V$ are isolated, $\Phi_\infty(x) \defeq \lim_{t \to \infty} \Phi_t(x)$ exists for every $x$, and for every law $\mu$ the laws $\Phi_t \push \mu$ converge weakly to $\Phi_\infty \push \mu$, which is concentrated on the critical points.
