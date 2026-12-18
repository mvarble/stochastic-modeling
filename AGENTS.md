# Writing for *Stochastic Modeling*

This repository is a textbook on stochastic processes as they are used to build generative models: Brownian motion and stochastic calculus, diffusions and their time reversal, optimal transport and Schrödinger bridges, Langevin dynamics, score matching and diffusion models, flow matching, and energy-based models. It is built with the [mesearch](https://github.com/mvarble/mesearch) packages: `@mvarble/mesearch-cms` holds the content, `@mvarble/mesearch-markdown` renders markdown and KaTeX, and `@mvarble/mesearch-ui` supplies the look. It does not use the `mesearch` CLI. Instead a small SvelteKit site in `src/` uses a book preset (`src/lib/cms/preset.js`), and that preset numbers the whole book hierarchically.

```sh
npm install
npm run dev              # live site
npm run build            # static site in build/; fails on any content or KaTeX problem
npm run lint:notation    # the notational checks below
npm run test:preset      # the numbering, on the fixture book in test/fixture/
```

`.npmrc` sets a supply-chain policy: a package version is installed only once it is seven days old (`min-release-age`), except the `@mvarble/*` packages, which are released alongside this book and may be taken the day they are published (`min-release-age-exclude`). npm honours both keys from version 11.21; an older npm ignores them with a warning, so add or update dependencies with `npx npm@11 install`. `npm ci` installs from the lockfile and is unaffected.

Everything in mesearch's `markup.md` applies: inline and display math, `@tag(slug)`, statements and proofs, and citations. A copy ships in `node_modules/@mvarble/mesearch-cms/agents/markup.md`. Its section "Laying out equations" decides what is displayed and how a display is broken into lines: a chain such as $a = b = c$ is never inline, and neither is an equation between stacked vectors; a short chain takes one line, several short chains in a row share one `gathered`, and `aligned` is for step-by-step derivations and over-long chains, with `&` before the *last* relation of the first row; equations that do not continue one another are separated by prose ("and", "where"), not by `\qquad`; a comma tuple $(v, u)$ is a stacked column (the book says so in its first chapter, `processes`, and in the notation appendix), and blocks side by side are juxtaposed, $[A \;\, b]$. The rest of this file says what is particular to this book, and it wins wherever the two disagree.

## Layout

```
content/book.md                          title, subtitle, preface (its body), and the order of chapters
content/chapters/<slug>/index.svx        one chapter per folder
content/chapters/<slug>/statements/*.md  the statements that chapter shows
content/chapters/<slug>/*.svelte         the chapter's plots
content/references.bib                   the bibliography
src/lib/sim/*.js                         simulation code shared by the plots of several chapters
```

`book.md` orders the chapters under `parts:` (each with a `title` and `chapters: [slug, ...]`) and `appendices:`.

## Numbering

- A chapter's number is its position in `book.md`, and an appendix gets a letter. It is never typed by hand.
- Each top-level `#` heading of a chapter is a **section**, numbered `c.s` automatically. `##` and `###` are unnumbered subsections.
- Inside a section, numbered equations (`@tag(slug)`) and statements (`<Statement {...x} />`) share one counter: `c.s.1`, `c.s.2`, … That counter starts afresh at each section.
- An equation inside a statement file cannot carry `@tag`: the tag is not registered. Tag the equation in the chapter instead, or refer to it in words.
- A chapter may open with unnumbered prose before its first `#`, but nothing numbered may come before the first `#`: the build reports it.
- The whole book is one scope, so every equation slug and statement slug must be unique across the book; the build reports clashes. Prefix them with a short chapter tag, as in `bm-levy` or `fm-marginal`. Section names may repeat between chapters (every chapter ends with `# Summary`). A repeated one is referred to as `sec:<chapter-slug>/<anchor>`.

References:

| written                         | renders as         |
| ------------------------------- | ------------------ |
| `[](eq:slug)`                   | (2.3.4)            |
| `[%full](statement:slug)`       | Theorem 2.3.5      |
| `[%kind %label](statement:slug)`| Theorem 2.3.5      |
| `[](sec:heading-anchor)`, `[](sec:chapter-slug/heading-anchor)` | §2.3 |
| `[](chap:chapter-slug)`         | Chapter 2          |
| `[](cite:key)`, `[§5.5](cite:key)` | [GoVa13, §5.5]  |

A section's anchor is its heading slug, made the way mesearch's `authoring.md` describes: lowercase, `$` removed, and runs of anything other than `a`–`z` and digits turned into `-`.

Statements are imported from `$lib/components/Statement.svelte` and proofs from `$lib/components/Proof.svelte`:

```svelte
<script>
	import Statement from '$lib/components/Statement.svelte';
	import Proof from '$lib/components/Proof.svelte';
	import * as schur from './statements/gauss-schur-marginal.md';
</script>
```

## The reader

The reader has a mathematics PhD's coursework.
Measure-theoretic probability is fluent, and so is stochastic calculus at the level of Øksendal, Karatzas and Shreve, and Jacod and Shiryaev: Brownian motion, continuous martingales, Itô's formula, stochastic differential equations, Girsanov's theorem, and weak convergence of processes.
So are real and functional analysis, linear algebra, and the basic theory of ordinary and partial differential equations.
The reader knows little statistics, no optimal transport, and none of the machine-learning literature's jargon.
Therefore:

- Do not teach measure theory, stochastic calculus, limit theorems, linear algebra or analysis: state what is used, in the book's notation, and cite it. *Do* teach optimal transport and the statistics that is used: estimators, likelihood, divergences, score matching.
- Name a theorem when using it: Fubini–Tonelli, Radon–Nikodym, dominated convergence, Doob's maximal inequality, the optional stopping theorem, Grönwall's inequality, the Picard–Lindelöf theorem, the divergence theorem, and so on.
- State the hypotheses under which a theorem is proved. Where the honest hypotheses are long (time reversal, uniqueness for the Fokker–Planck equation), state a clean sufficient set, say that it is not the sharpest, and cite where the sharp version lives.
- Say which algebra is routine and skip it, and do the algebra that is not.
- Every term of art gets a definition before use, with its probability name beside its machine-learning name (a "score" is the gradient of a log-density; a "noise schedule" is the pair of coefficients of a Gaussian kernel; "training a flow" is least-squares regression for a conditional expectation). Appendix B collects these.
- Nothing is used before it is proved or stated. A chapter may say that a later chapter returns to an idea, but no argument may depend on a later chapter.

## Notation (strict)

- The probability model is $(\Omega, \scrF, \rmP)$. For each letter, $\bbX$ is a space with σ-algebra $\scrX$, $x \in \bbX$ is a point, and $\bfx : \Omega \to \bbX$ is an $\scrF/\scrX$-measurable map, an *uncertain quantity*. Expectation is $\EE$.
- A process is a family $\bfx = (\bfx_t)_{t \in [0, T]}$; with continuous paths it is also one uncertain quantity in the path space $\Path([0, T]; \bbR^d)$, and its law there is the *path law* $\mu_{\bfx}$. The law of the marginal $\bfx_t$ is $\mu_t$ and its density $p_t$; these names are declared in each chapter that uses them.
- $\mu_{\bfx}$ is the law of $\bfx$, written with a placeholder as $\mu_{\bfx}(\rmd x)$. Lebesgue measure is $\rmd x$. A density is a Radon–Nikodym derivative, $\mu_{\bfx}(\rmd x) = p_{\bfx}(x) \, \rmd x$. The image of a measure $\mu$ under a map $f$ is $f\push\mu$.
- **A function is never named by its argument.** $p_{\bfx}$ is a function and $p_{\bfx}(x)$ is a number; $p(x)$ and $p(y)$ are one function $p$ at two points. Never write $p(x \mid y)$ for a conditional density. Write $p_{\bfx \mid \bfy}(x \mid y)$: a function of two arguments, a version of the conditional density of $\bfx$ given $\bfy$. A bare $p$ is allowed only for a function that has genuinely been named $p$. A time or index subscript ($p_t$, $p_{s \mid t}$) is part of a function's name.
- Brownian motion is $\bfw$. A drift is $b$, a diffusion coefficient $\sigma$, a velocity field $v$; time-dependent fields carry the time as a subscript, $b_t(x)$, $v_t(x)$.
- **Time runs from data to noise.** In every chapter that has a data law and a reference (noise) law, the data law sits at $t = 0$ and the reference law at the final time. Generation runs time backwards. Much of the literature on flow matching uses the opposite convention; the dictionary appendix says so, and the text says so where it matters.
- Gaussian law: $\calN(m, \Sigma)$; its density at $x$ is written $\varphi(x; m, \Sigma)$.
- Matrices are upright capitals ($A$, $\Sigma$). The transpose is `^\T`, the inverse `^\inv`. The site-wide macros are in `site.config.js`: `\KL`, `\divg`, `\Wass`, `\Cpl`, `\Prob`, `\Path`, `\push`, `\qv{...}`, and the rest.
- In `.md` and `.svx`, write `\ast`, never `*`, inside math.

`npm run lint:notation` catches the commonest slips: $p(x \mid y)$, $p_x(x)$, and `*`. It also catches what a pattern can of the layout rules above (an inline chain, an inline equation between stacked vectors, `&` before the first relation in `aligned`, a row written with commas) and a line of prose holding two sentences. `<!-- notation: deliberate -->` on its own line exempts the paragraph after it, for text that quotes a forbidden convention in order to forbid it.

## Prose

The register is a mathematics textbook: impersonal, in full sentences and paragraphs, with motivation before definitions and summaries after results. Each chapter opens by saying what it does and what it uses, and closes with a summary section.

History is told in asides, `<History title="...">` from `$lib/components/History.svelte`, with a blank line after the opening tag and before the closing one. An aside is never numbered, holds no statement and no tagged equation, and nothing in the argument depends on it. Dates and attributions in an aside are cited like anything else, or left uncited only when they are common knowledge. Never address the reader, never write in the first person, and never refer to a conversation, a codebase, or any context outside the book. Prefer a worked example to a bare definition.

One sentence to a line. In `.md` and `.svx` files every sentence of prose starts on a new line, and a paragraph is a run of such lines, so that a change to one sentence is a change to one line of the diff. A sentence continuing a list item is indented to the item's text. Tables, displays and markup keep their own lines.

Cite in the sentence that relies on the source, pointing at a chapter or section when possible. Cite only entries in `content/references.bib`, and add an entry only after confirming its details.

## Plots

A plot is a Svelte component in its chapter's folder. Its colours come from `var(--series-1)` … `var(--series-8)`, `var(--ink)`, `var(--muted)`, `var(--rule)` and `var(--paper-raised)`, or from `palette` in `@mvarble/mesearch-ui` for a canvas, so that it reads in both themes. Wrap it in `<div class="figure">`, and give it a `.caption` and, if it has controls, `.controls`. A plot with randomness uses a seeded generator, so that the page is the same on every load. Simulation code shared between chapters (the seeded generator, Gaussian mixtures and their exact scores and velocities) lives in `src/lib/sim/` and is imported as `$lib/sim/...`.
