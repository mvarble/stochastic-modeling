<!--
    The time-averaged field u* of the optimal coupling between the book's
    mixture and N(0, 1), its potential V* = -∫u*, and sampling by descent
    along u* followed by Langevin dynamics for -ε log p at temperature ε.
-->
<script>
	import { DATA, pdf, score, w1, otToNormal, mapAt, displacedDensity } from '$lib/sim/mixture.js';
	import { rng, normals, histogram } from '$lib/sim/random.js';
	import { scale, ticks, polyline, fmt } from '$lib/sim/plot.js';

	let { children } = $props();

	let S = $state(1);
	let eps = $state(0.2);
	let L = $state(1);
	let seed = $state(3);

	// u*(x) = ∫ p_t(x) (x0 - T(x0)) dt / ∫ p_t(x) dt, with x0 = T_t^{-1}(x), tabulated.
	const map = otToNormal(DATA);
	const GL = -6;
	const GH = 6;
	const NX = 300;
	const dx = (GH - GL) / NX;
	const gx = Array.from({ length: NX + 1 }, (_, i) => GL + i * dx);
	function inv(t, x) {
		let lo = -8;
		let hi = 8;
		for (let k = 0; k < 40; k++) {
			const m = 0.5 * (lo + hi);
			if ((1 - t) * m + t * mapAt(map, m) < x) lo = m;
			else hi = m;
		}
		return 0.5 * (lo + hi);
	}
	const NT = 60;
	const ustar = gx.map((x) => {
		let num = 0;
		let den = 0;
		for (let j = 0; j < NT; j++) {
			const t = (j + 0.5) / NT;
			const p = displacedDensity(DATA, map, t, x);
			if (p <= 0) continue;
			const x0 = inv(t, x);
			num += p * (x0 - mapAt(map, x0));
			den += p;
		}
		return den > 0 ? num / den : 0;
	});
	const uAt = (x) => {
		const f = (x - GL) / dx;
		const i = Math.max(0, Math.min(NX - 1, Math.floor(f)));
		const r = Math.max(0, Math.min(1, f - i));
		return (1 - r) * ustar[i] + r * ustar[i + 1];
	};
	// V* = -∫ u*, shifted to minimum zero.
	const Vstar = (() => {
		const V = [0];
		for (let i = 1; i <= NX; i++) V.push(V[i - 1] - 0.5 * (ustar[i - 1] + ustar[i]) * dx);
		const m = Math.min(...V);
		return V.map((v) => v - m);
	})();

	const N = 1500;
	let sim = $derived.by(() => {
		const u = rng(seed);
		const g = normals(u);
		const h = 0.01;
		const hl = 0.002;
		const out = [];
		for (let k = 0; k < N; k++) {
			let x = g();
			for (let n = 0; n < Math.round(S / h); n++) x += h * uAt(x);
			if (eps > 0) {
				const sd = Math.sqrt(2 * eps * hl);
				for (let n = 0; n < Math.round(L / hl); n++) x += hl * eps * score(DATA, x) + sd * g();
			}
			out.push(x);
		}
		return out;
	});

	const XL = -4.5;
	const XH = 4.5;
	const W = 720;
	const H = 300;
	const left = { x0: 40, x1: 330, y0: 14, y1: H - 34 };
	const right = { x0: 370, x1: W - 10, y0: 14, y1: H - 34 };
	const lx = scale(XL, XH, left.x0, left.x1);
	const rxs = scale(XL, XH, right.x0, right.x1);
	const grid = Array.from({ length: 300 }, (_, j) => XL + ((j + 0.5) / 300) * (XH - XL));
	const inView = gx.map((x, i) => [x, i]).filter(([x]) => x >= XL && x <= XH);
	let dataEnergy = $derived.by(() => {
		const e = grid.map((x) => -eps * Math.log(pdf(DATA, x)));
		const m = Math.min(...e);
		return e.map((v) => v - m);
	});
	const vmax = Math.max(...inView.map(([, i]) => Vstar[i]));
	let ymaxL = $derived(1.1 * Math.max(vmax, 1e-9));
	let ly = $derived(scale(0, ymaxL, left.y1, left.y0));
	const BINS = 60;
	let hist = $derived(histogram(sim, XL, XH, BINS));
	let dist = $derived(w1(DATA, sim));
	let ymaxR = $derived(1.1 * Math.max(...grid.map((x) => pdf(DATA, x)), ...hist));
	let ry = $derived(scale(0, ymaxR, right.y1, right.y0));
</script>

<div class="figure">
	<svg viewBox="0 0 {W} {H}" role="img" aria-label="A time-averaged transport potential, a data energy, and sampling by descent then Langevin dynamics">
		<rect x="0" y="0" width={W} height={H} fill="var(--paper-raised)" />
		<line x1={left.x0} x2={left.x1} y1={left.y1} y2={left.y1} stroke="var(--rule)" />
		<path d={polyline(inView.map(([x]) => lx(x)), inView.map(([, i]) => ly(Vstar[i])))} fill="none" stroke="var(--series-1)" stroke-width="2" />
		{#if eps > 0}
			<path d={polyline(grid.map(lx), dataEnergy.map((v) => ly(Math.min(v, ymaxL * 1.05))))} fill="none" stroke="var(--series-3)" stroke-width="2" />
		{/if}
		{#each ticks(XL, XH, 6) as x (x)}
			<text x={lx(x)} y={left.y1 + 14} font-size="10" text-anchor="middle" fill="var(--muted)">{x}</text>
		{/each}
		<line x1={left.x0 + 8} x2={left.x0 + 26} y1={left.y0 + 8} y2={left.y0 + 8} stroke="var(--series-1)" stroke-width="2" />
		<text x={left.x0 + 30} y={left.y0 + 12} font-size="11" fill="var(--ink)">V* (transport)</text>
		<line x1={left.x0 + 8} x2={left.x0 + 26} y1={left.y0 + 24} y2={left.y0 + 24} stroke="var(--series-3)" stroke-width="2" />
		<text x={left.x0 + 30} y={left.y0 + 28} font-size="11" fill="var(--ink)">−ε log p (data energy)</text>
		<text x={(left.x0 + left.x1) / 2} y={H - 6} font-size="11" text-anchor="middle" fill="var(--muted)">potentials</text>
		<line x1={right.x0} x2={right.x1} y1={right.y1} y2={right.y1} stroke="var(--rule)" />
		{#each hist as v, i (i)}
			<rect x={rxs(XL + (i * (XH - XL)) / BINS)} y={ry(v)} width={(right.x1 - right.x0) / BINS} height={right.y1 - ry(v)} fill="var(--series-2)" fill-opacity="0.45" />
		{/each}
		<path d={polyline(grid.map(rxs), grid.map((x) => ry(pdf(DATA, x))))} fill="none" stroke="var(--ink)" stroke-width="1.3" />
		{#each ticks(XL, XH, 9) as x (x)}
			<text x={rxs(x)} y={right.y1 + 14} font-size="10" text-anchor="middle" fill="var(--muted)">{x}</text>
		{/each}
		<text x={(right.x0 + right.x1) / 2} y={H - 6} font-size="11" text-anchor="middle" fill="var(--muted)">samples vs data</text>
	</svg>
	<div class="controls">
		<label>descent time <input type="range" min="0" max="10" step="0.1" bind:value={S} /> {S.toFixed(1)}</label>
		<label>temperature ε <input type="range" min="0" max="0.5" step="0.01" bind:value={eps} /> {eps.toFixed(2)}</label>
		<label>Langevin time <input type="range" min="0" max="5" step="0.1" bind:value={L} /> {L.toFixed(1)}</label>
		<label>seed <input type="range" min="1" max="30" step="1" bind:value={seed} /> {seed}</label>
	</div>
	<p class="readout">{N} samples · 1-Wasserstein distance to the data law {fmt(dist, 3)}</p>
	{#if children}<div class="caption">{@render children()}</div>{/if}
</div>
