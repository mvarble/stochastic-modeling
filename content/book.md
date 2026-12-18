---
title: Stochastic Modeling
subtitle: Diffusions, transport and energies, from Itô calculus to diffusion models, flow matching and energy matching
parts:
    - title: Processes
      chapters: [processes, diffusions, change-of-measure, conditioning]
    - title: Transporting probability
      chapters: [continuity-equation, optimal-transport, langevin, schrodinger-bridges]
    - title: Diffusion models
      chapters: [time-reversal, score-matching, diffusion-models]
    - title: Flows
      chapters: [flow-matching, couplings]
    - title: Energy
      chapters: [energy-based-models, energy-matching]
appendices: [notation, dictionary]
---

This book is about one construction, met in several guises.
A probability law on a space of large dimension (the law of natural images, of molecular conformations, of audio) is known only through samples.
A *generative model* is a procedure that produces further samples from (approximately) that law.
Every procedure studied here works in the same way.
It starts from a law that is easy to sample, typically a standard Gaussian, and moves its mass, continuously in time, until it has become the law of the data.
The motion is described by a differential equation, ordinary or stochastic, whose coefficients are learned from the samples.

Three families of such procedures dominate current practice.
*Diffusion models* run a stochastic differential equation that gradually destroys the data, and generate by running it backwards in time; what must be learned is the gradient of the logarithm of the noised densities, the *score*.
*Flow matching* chooses a path of laws from data to noise directly, by interpolating samples, and learns the velocity field of an ordinary differential equation that follows the path.
*Energy-based models* learn a single scalar function whose Gibbs density is the data law, and sample it with a Langevin diffusion; *energy matching* asks that one such function also serve as the potential of the transport.
Behind all three lie a small number of mathematical facts: Itô's formula, the Fokker–Planck equation, Girsanov's theorem, the time reversal of diffusions, the continuity equation, the theory of optimal transport, and the observation that a least-squares regression recovers a conditional expectation.
The aim of the book is to develop these facts in order, carefully enough that each algorithm can be seen to compute something precisely stated, and to say which of its guarantees are theorems.

## What the reader is assumed to know

The book is written for a reader with the coursework of a doctoral student in mathematics who has also studied stochastic processes.
Measure-theoretic probability is assumed, and so is stochastic calculus at the level of Øksendal [](cite:oksendal2003) and Karatzas and Shreve [](cite:karatzas1991): Brownian motion, continuous martingales, the Itô integral and Itô's formula, stochastic differential equations and their strong and weak solutions, Girsanov's theorem, and the Markov property of diffusions.
So is the theory of weak convergence of processes, at the level of Jacod and Shiryaev [](cite:jacod2003).
Real and functional analysis, linear algebra, and the elementary theory of ordinary and partial differential equations are assumed as well.
None of these is reviewed.
Where a theorem from them is used, it is named and cited, and Part I collects, in the notation of the book, the facts of stochastic calculus that the later parts rely on.

What is *not* assumed is any statistics or machine learning.
Estimators, likelihoods, divergences, score matching, and the vocabulary of the generative-modeling literature are introduced as they are needed, always next to their meaning in probability.
Nor is optimal transport assumed: its theory is developed in Part II as far as it is needed.

## What the book does

Part I fixes the language and collects the stochastic calculus the rest of the book uses, in the form in which it is used.
[](chap:processes) fixes the notation and the three general tools that recur everywhere: image measures, relative entropy, and Markov kernels with their generators.
[](chap:diffusions) recalls stochastic differential equations and derives the two Kolmogorov equations, the backward equation for expectations and the forward, Fokker–Planck, equation for densities, and treats linear equations and the Ornstein–Uhlenbeck process in detail.
[](chap:change-of-measure) computes, from Girsanov's theorem, the relative entropy between the laws of two diffusions, which is the inequality underneath every likelihood bound in the book.
[](chap:conditioning) conditions a diffusion on its future through Doob's h-transform and constructs bridges.

Part II studies how laws are moved.
[](chap:continuity-equation) describes the motion of a law under a vector field and shows that every diffusion has a deterministic *probability flow* with the same marginals, whose velocity involves the score.
[](chap:optimal-transport) develops optimal transport, Brenier's theorem and the dynamic formulation of Benamou and Brenier.
[](chap:langevin) studies the Langevin diffusion, which samples a law from its density, its exponential convergence under a log-Sobolev inequality, and its interpretation as a gradient flow.
[](chap:schrodinger-bridges) combines the two previous chapters: entropic optimal transport and the Schrödinger problem of finding the most likely diffusion between two laws.

Part III assembles diffusion models.
[](chap:time-reversal) proves that a diffusion run backwards is again a diffusion, with a drift corrected by the score.
[](chap:score-matching) shows how the score is learned from samples, by the identities of Hyvärinen, of Vincent, and of Tweedie.
[](chap:diffusion-models) puts these together, proves the bound on the relative entropy of the generated law, and treats sampling and conditional generation.

Part IV treats flows.
[](chap:flow-matching) shows that interpolating samples defines a velocity field whose flow transports one law to the other, and that a regression learns it.
[](chap:couplings) studies the effect of the coupling of the endpoints: rectification, optimal and minibatch couplings, and bridge matching with its relation to the Schrödinger bridge.

Part V treats energies.
[](chap:energy-based-models) develops maximum likelihood, contrastive divergence, score matching and noise-contrastive estimation for unnormalised densities.
[](chap:energy-matching) asks when a transport field is a gradient, what a regression onto time-independent fields produces, and why a potential that both transports and, near the data, is a Gibbs energy needs a temperature; this is the mathematics behind energy matching.

[](chap:notation) lists the notation and [](chap:dictionary) is a dictionary between the vocabulary of generative modeling and that of probability, analysis and optimisation.

## How the book is meant to be read

The chapters are in logical order: each uses only what precedes it, and nothing is used before it has been proved or stated.
Part I is short and mostly recalls known results, but it fixes the notation, and its last two chapters, on relative entropy between diffusions and on conditioning, are used repeatedly and are worth reading in full.
Each chapter opens by saying what it does and what it uses, and closes with a summary.
Historical asides, set off from the text, say where the ideas came from; nothing in the argument depends on them.
Several chapters contain interactive figures, computed in the page from seeded random numbers so that they are the same on every visit.
Most use a single one-dimensional example, a mixture of three Gaussians, for which every score and every velocity in the book can be computed exactly.
The same law appears from [](chap:diffusions) to the last chapter, so that the methods can be compared on common ground.

## Notation, in brief

The conventions are fixed in [](chap:processes) and listed in [](chap:notation).
Three are worth stating at the outset.
First, for each letter there is a family of typefaces: $\bbX$ is a measurable space with σ-algebra $\scrX$, $x \in \bbX$ is a point of it, and $\bfx : \Omega \to \bbX$ is an uncertain quantity, a measurable map on the underlying probability space $(\Omega, \scrF, \rmP)$.
Second, functions are never named by their arguments.
The density of $\bfx$ is a function $p_{\bfx}$, its value at $x$ is $p_{\bfx}(x)$, and a conditional density of $\bfx$ given $\bfy$ is a function $p_{\bfx \mid \bfy}$ of two arguments, evaluated as $p_{\bfx \mid \bfy}(x \mid y)$.
Third, wherever there is a law of data and a reference law of noise, the data sit at time $0$ and the noise at the final time, so that generation always runs time backwards.
Much of the flow-matching literature uses the opposite convention, and the text says so where it matters.

## How the numbering works

Chapters are numbered $1, 2, \dots$, and appendices are lettered.
Each chapter is divided into sections, numbered $c.s$ within chapter $c$.
Inside a section, the displayed equations that are referred to and the formal statements (definitions, theorems, lemmas, propositions, corollaries, remarks, examples) share a single counter.
So “Theorem 4.3.2” is the second numbered item of the third section of the fourth chapter, and the equation after it is “(4.3.3)”.
References to sections are written with a section sign, as in “§4.3”.

## Sources

The book draws on a number of texts, cited where they are used.
Stochastic calculus is cited from Karatzas and Shreve [](cite:karatzas1991), Øksendal [](cite:oksendal2003) and Revuz and Yor [](cite:revuz1999), and limit theorems from Jacod and Shiryaev [](cite:jacod2003).
Optimal transport follows Villani [](cite:villani2003) and Santambrogio [](cite:santambrogio2015), and gradient flows Ambrosio, Gigli and Savaré [](cite:ambrosio2008).
The Langevin diffusion and functional inequalities follow Bakry, Gentil and Ledoux [](cite:bakry2014) and Pavliotis [](cite:pavliotis2014).
The Schrödinger problem is that of Léonard's survey [](cite:leonard2014).
Diffusion models are those of Song and coauthors [](cite:song2021), flow matching that of Lipman and coauthors [](cite:lipman2023), Liu, Gong and Liu [](cite:liu2023) and Albergo and Vanden-Eijnden [](cite:albergo2023), and energy matching that of Balcerak and coauthors [](cite:balcerak2025).
