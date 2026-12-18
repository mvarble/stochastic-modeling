// A seeded generator (mulberry32) and the variates the plots draw from it, so
// that every plot shows the same picture on every load.

export function rng(seed) {
	let s = seed >>> 0;
	return () => {
		s = (s + 0x6d2b79f5) >>> 0;
		let t = s;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

// Standard normal variates (Box–Muller), from a seed or from a uniform generator.
export function normals(seedOrUniform) {
	const u = typeof seedOrUniform == 'function' ? seedOrUniform : rng(seedOrUniform);
	return () => Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(2 * Math.PI * u());
}

// Counts of `xs` in `bins` equal cells of [lo, hi], normalised to a density.
export function histogram(xs, lo, hi, bins) {
	const h = new Array(bins).fill(0);
	const w = (hi - lo) / bins;
	let n = 0;
	for (const x of xs) {
		if (!Number.isFinite(x)) continue;
		n++;
		const i = Math.floor((x - lo) / w);
		if (i >= 0 && i < bins) h[i]++;
	}
	return h.map((c) => c / (Math.max(n, 1) * w));
}
