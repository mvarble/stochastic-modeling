// What the site needs to know that is not content: its title, its author,
// the URL prefix it is served under, and the KaTeX macros every chapter gets
// (on top of the base table of `@mvarble/mesearch-markdown`: `\bfx`, `\bbX`,
// `\scrX`, `\calF`, `\rmd`, `\rmP`, `\defeq`, ...).
export default {
	title: 'Stochastic Modeling',
	author: 'Matthew Varble',
	lang: 'en',
	// `BASE=/stochastic-modeling npm run build` for a site served from a subdirectory.
	base: (globalThis.process?.env?.BASE ?? '').replace(/\/+$/, ''),
	katexMacros: {
		// Expectation, covariance, variance, Gaussian law, trace, ...
		'\\EE': '\\operatorname{\\mathbb{E}}',
		'\\Cov': '\\operatorname{Cov}',
		'\\Var': '\\operatorname{Var}',
		'\\calN': '\\mathcal{N}',
		'\\tr': '\\operatorname{tr}',
		'\\diag': '\\operatorname{diag}',
		'\\supp': '\\operatorname{supp}',
		'\\argmin': '\\operatorname*{arg\\,min}',
		'\\argmax': '\\operatorname*{arg\\,max}',
		'\\T': '{\\mathsf{T}}',
		'\\inv': '{-1}',
		'\\invT': '{-\\mathsf{T}}',
		'\\given': '\\,\\vert\\,',
		'\\norm': '\\left\\lVert #1 \\right\\rVert',
		'\\abs': '\\left\\lvert #1 \\right\\rvert',
		'\\ip': '\\left\\langle #1, #2 \\right\\rangle',
		'\\id': '\\mathrm{id}',
		'\\ind': '\\mathbf{1}',
		'\\dd': '\\,\\rmd',
		// Divergence, Laplacian, gradient and Hessian of a field on R^d.
		'\\divg': '\\operatorname{div}',
		'\\Hess': '\\nabla^2',
		// Relative entropy, Fisher divergence, Wasserstein distance, couplings.
		'\\KL': '\\operatorname{KL}',
		'\\FD': '\\operatorname{FD}',
		'\\Wass': '\\mathsf{W}',
		'\\Cpl': '\\Pi',
		// Spaces of probability measures and of paths.
		'\\Prob': '\\mathcal{P}',
		'\\Path': '\\mathsf{C}',
		'\\Lip': '\\operatorname{Lip}',
		'\\law': '\\mu',
		'\\Law': '\\operatorname{Law}',
		'\\push': '{}_{\\#}',
		'\\qv': '\\langle #1 \\rangle',
	},
};
