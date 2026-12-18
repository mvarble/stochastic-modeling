// One-dimensional Gaussian mixtures and the Gaussian paths through them.
//
// A mixture is { w: [...], m: [...], s: [...] } (weights, means, standard
// deviations). If x0 follows the mixture and z ~ N(0, 1) is independent,
// then x = a x0 + b z follows the mixture with means a m and variances
// a^2 s^2 + b^2, and every conditional expectation given x is explicit. That
// makes the score of every noised law, the posterior mean of Tweedie's
// formula and the velocity of every Gaussian interpolant exact, which is what
// the plots of the diffusion and flow chapters need.

const SQ2PI = Math.sqrt(2 * Math.PI);

export const phi = (x, m, s) => Math.exp(-0.5 * ((x - m) / s) ** 2) / (s * SQ2PI);

// The data law used throughout the book's plots: three bumps of unequal mass.
export const DATA = { w: [0.25, 0.45, 0.3], m: [-2.2, 0.3, 2.4], s: [0.35, 0.55, 0.3] };

export function pdf(mix, x) {
	let p = 0;
	for (let i = 0; i < mix.w.length; i++) p += mix.w[i] * phi(x, mix.m[i], mix.s[i]);
	return p;
}

// The error function (Abramowitz–Stegun 7.1.26, absolute error below 1.5e-7).
function erf(x) {
	const t = 1 / (1 + 0.3275911 * Math.abs(x));
	const y =
		1 -
		((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) *
			t *
			Math.exp(-x * x);
	return x >= 0 ? y : -y;
}
export const Phi = (x) => 0.5 * (1 + erf(x / Math.SQRT2));

export function cdf(mix, x) {
	let c = 0;
	for (let i = 0; i < mix.w.length; i++) c += mix.w[i] * Phi((x - mix.m[i]) / mix.s[i]);
	return c;
}

// The quantile function, by bisection on the distribution function.
export function quantile(mix, u, lo = -12, hi = 12) {
	for (let k = 0; k < 60; k++) {
		const mid = 0.5 * (lo + hi);
		if (cdf(mix, mid) < u) lo = mid;
		else hi = mid;
	}
	return 0.5 * (lo + hi);
}

export function sample(mix, uniform, normal) {
	let u = uniform();
	let i = 0;
	while (i < mix.w.length - 1 && u > mix.w[i]) u -= mix.w[i++];
	return mix.m[i] + mix.s[i] * normal();
}

// The law of a x0 + b z.
export const noised = (mix, a, b) => ({
	w: mix.w,
	m: mix.m.map((m) => a * m),
	s: mix.s.map((s) => Math.sqrt(a * a * s * s + b * b)),
});

// The score d/dx log p at x.
export function score(mix, x) {
	let p = 0;
	let dp = 0;
	for (let i = 0; i < mix.w.length; i++) {
		const f = mix.w[i] * phi(x, mix.m[i], mix.s[i]);
		p += f;
		dp -= (f * (x - mix.m[i])) / (mix.s[i] * mix.s[i]);
	}
	return p > 0 ? dp / p : 0;
}

// E[x0 | x] and E[z | x] for x = a x0 + b z, with x0 ~ mix and z ~ N(0, 1).
export function posterior(mix, a, b, x) {
	let tot = 0;
	let e0 = 0;
	let ez = 0;
	for (let i = 0; i < mix.w.length; i++) {
		const v = a * a * mix.s[i] ** 2 + b * b;
		const sd = Math.sqrt(v);
		const r = mix.w[i] * phi(x, a * mix.m[i], sd);
		const d = x - a * mix.m[i];
		tot += r;
		e0 += r * (mix.m[i] + ((a * mix.s[i] ** 2) / v) * d);
		ez += r * ((b / v) * d);
	}
	if (tot <= 0) return { x0: 0, z: 0 };
	return { x0: e0 / tot, z: ez / tot };
}

// Gaussian paths x_t = alpha(t) x0 + sigma(t) z, with their derivatives.
export const paths = {
	// The Ornstein–Uhlenbeck process dx = -x dt + sqrt(2) dw.
	ou: {
		a: (t) => Math.exp(-t),
		b: (t) => Math.sqrt(1 - Math.exp(-2 * t)),
		da: (t) => -Math.exp(-t),
		db: (t) => Math.exp(-2 * t) / Math.sqrt(Math.max(1 - Math.exp(-2 * t), 1e-12)),
	},
	// The linear interpolant (1 - t) x0 + t z.
	linear: {
		a: (t) => 1 - t,
		b: (t) => t,
		da: () => -1,
		db: () => 1,
	},
};

// The marginal velocity E[a'(t) x0 + b'(t) z | x_t = x] of a Gaussian path.
export function velocity(mix, path, t, x) {
	const a = path.a(t);
	const b = path.b(t);
	const e = posterior(mix, a, b, x);
	return path.da(t) * e.x0 + path.db(t) * e.z;
}

// The 1-Wasserstein distance between an empirical law and a mixture, through
// quantiles: the mean of |x_(i) - F^{-1}((i - 1/2) / n)|.
export function w1(mix, xs) {
	const s = xs.filter(Number.isFinite).sort((p, q) => p - q);
	const n = s.length;
	let d = 0;
	for (let i = 0; i < n; i++) d += Math.abs(s[i] - quantile(mix, (i + 0.5) / n));
	return n ? d / n : NaN;
}

// The standard normal quantile, by bisection.
export function PhiInv(u) {
	let lo = -12;
	let hi = 12;
	for (let k = 0; k < 64; k++) {
		const mid = 0.5 * (lo + hi);
		if (Phi(mid) < u) lo = mid;
		else hi = mid;
	}
	return 0.5 * (lo + hi);
}

// The monotone (optimal) map T = Phi^{-1} o F from a mixture to N(0, 1),
// tabulated on a grid, with its derivative T' = p / phi(T).
export function otToNormal(mix, lo = -6, hi = 6, n = 1200) {
	const xs = [];
	const T = [];
	const dT = [];
	for (let i = 0; i < n; i++) {
		const x = lo + ((i + 0.5) / n) * (hi - lo);
		const y = PhiInv(Math.min(Math.max(cdf(mix, x), 1e-15), 1 - 1e-15));
		xs.push(x);
		T.push(y);
		dT.push(pdf(mix, x) / Math.max(phi(y, 0, 1), 1e-300));
	}
	return { xs, T, dT, lo, hi, n };
}

// The density at x of ((1 - t) id + t T) pushed forward from the mixture,
// for a tabulated monotone map.
export function displacedDensity(mix, map, t, x) {
	const { xs, T, dT } = map;
	const pos = (i) => (1 - t) * xs[i] + t * T[i];
	let lo = 0;
	let hi = xs.length - 1;
	if (x <= pos(lo) || x >= pos(hi)) return 0;
	while (hi - lo > 1) {
		const mid = (lo + hi) >> 1;
		if (pos(mid) < x) lo = mid;
		else hi = mid;
	}
	const r = (x - pos(lo)) / (pos(hi) - pos(lo));
	const at = (i) => pdf(mix, xs[i]) / ((1 - t) + t * dT[i]);
	return (1 - r) * at(lo) + r * at(hi);
}

// The map value T(x) by linear interpolation in the table.
export function mapAt(map, x) {
	const { xs, T, lo, hi, n } = map;
	const f = ((x - lo) / (hi - lo)) * n - 0.5;
	const i = Math.max(0, Math.min(n - 2, Math.floor(f)));
	const r = Math.max(0, Math.min(1, f - i));
	return (1 - r) * T[i] + r * T[i + 1];
}
