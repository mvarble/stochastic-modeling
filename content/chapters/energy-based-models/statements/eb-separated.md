---
type: statement
kind: proposition
title: Score matching cannot weigh separated modes
---

For $a \in \bbR^d$ and $w \in (0, 1)$, let $\mu_w \defeq w \, \calN(-a, I) + (1 - w) \, \calN(a, I)$.
For fixed $w, w' \in (0, 1)$ there are constants $c, C > 0$ such that

$$
	\FD(\mu_w \mid \mu_{w'}) \le C \abs{a}^2 e^{-c \abs{a}^2}
$$

for all $a$, while $\KL(\mu_w \mid \mu_{w'})$ tends to $w \log(w / w') + (1 - w) \log\big((1 - w) / (1 - w')\big)$ as $\abs{a} \to \infty$.
