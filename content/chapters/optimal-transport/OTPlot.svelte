<!--
    Two couplings of the book's mixture (t = 0) with N(0, 1) (t = 1): the
    optimal (quantile) coupling and the independent one. Segments join coupled
    points; the shading is the law of (1 - t) x + t y under the coupling. The
    right panel compares both laws at the selected time.
-->
<script>
	import DensityField from '$lib/sim/DensityField.svelte';
	import { DATA, pdf, noised, sample, quantile, otToNormal, displacedDensity, mapAt } from '$lib/sim/mixture.js';
	import { rng, normals } from '$lib/sim/random.js';
	import { scale, ticks, polyline, fmt } from '$lib/sim/plot.js';

	let { children } = $props();

	let kind = $state('ot');
	let tSel = $state(0.5);
	let nSeg = $state(40);
	let seed = $state(1);

	const XL = -4.5;
	const XH = 4.5;
	const W = 720;
	const H = 300;
	const left = { x0: 44, x1: 500, y0: 14, y1: H - 34 };
	const right = { x0: 530, x1: W - 10, y0: 14, y1: H - 34 };
	const sx = scale(0, 1, left.x0, left.x1);
	const sy = scale(XL, XH, left.y1, left.y0);

	const map = otToNormal(DATA);
	const otDensity = (t, x) => displacedDensity(DATA, map, t, x);
	const indDensity = (t, x) => pdf(noised(DATA, 1 - t, t), x);
	let density = $derived(kind == 'ot' ? otDensity : indDensity);

	let segments = $derived.by(() => {
		const u = rng(seed);
		const g = normals(u);
		const out = [];
		for (let k = 0; k < nSeg; k++) {
			if (kind == 'ot') {
				const x = quantile(DATA, (k + 0.5) / nSeg);
				out.push([x, mapAt(map, x)]);
			} else out.push([sample(DATA, u, g), g()]);
		}
		return out;
	});

	// Kinetic energies: the optimal one by quadrature, the independent one exactly.
	const w2sq = (() => {
		let s = 0;
		for (let i = 0; i < map.n; i++) {
			const dx = (map.hi - map.lo) / map.n;
			s += (map.T[i] - map.xs[i]) ** 2 * pdf(DATA, map.xs[i]) * dx;
		}
		return s;
	})();
	const indCost = DATA.w.reduce((a, w, i) => a + w * (DATA.m[i] ** 2 + DATA.s[i] ** 2), 0) + 1;

	const grid = Array.from({ length: 300 }, (_, j) => XL + ((j + 0.5) / 300) * (XH - XL));
	let sliceOt = $derived(grid.map((x) => otDensity(tSel, x)));
	let sliceInd = $derived(grid.map((x) => indDensity(tSel, x)));
	let pmax = $derived(1.1 * Math.max(...sliceOt, ...sliceInd));
	let rx = $derived(scale(0, pmax, right.x0, right.x1));
</script>

<div class="figure">
	<svg viewBox="0 0 {W} {H}" role="img" aria-label="Optimal and independent couplings of a mixture with a Gaussian">
		<rect x="0" y="0" width={W} height={H} fill="var(--paper-raised)" />
		<DensityField {density} t0={0} t1={1} x0={XL} x1={XH} box={left} />
		{#each segments as [a, b], k (k)}
			<line x1={sx(0)} y1={sy(a)} x2={sx(1)} y2={sy(b)} stroke="var(--series-2)" stroke-width="1" stroke-opacity="0.8" />
		{/each}
		<line x1={sx(tSel)} x2={sx(tSel)} y1={left.y0} y2={left.y1} stroke="var(--ink)" stroke-dasharray="3 3" />
		{#each ticks(0, 1, 5) as t (t)}
			<text x={sx(t)} y={left.y1 + 14} font-size="10" text-anchor="middle" fill="var(--muted)">{t}</text>
		{/each}
		{#each ticks(XL, XH, 6) as x (x)}
			<text x={left.x0 - 6} y={sy(x) + 3} font-size="10" text-anchor="end" fill="var(--muted)">{x}</text>
		{/each}
		<text x={(left.x0 + left.x1) / 2} y={H - 6} font-size="11" text-anchor="middle" fill="var(--muted)">time t (data at 0, Gaussian at 1)</text>
		<line x1={right.x0} x2={right.x0} y1={right.y0} y2={right.y1} stroke="var(--rule)" />
		<path d={polyline(sliceOt.map(rx), grid.map(sy))} fill="none" stroke="var(--series-1)" stroke-width="1.8" />
		<path d={polyline(sliceInd.map(rx), grid.map(sy))} fill="none" stroke="var(--ink)" stroke-width="1.2" stroke-dasharray="4 3" />
		<text x={(right.x0 + right.x1) / 2} y={H - 6} font-size="11" text-anchor="middle" fill="var(--muted)">laws at t = {tSel.toFixed(2)}</text>
	</svg>
	<div class="controls">
		<label
			>coupling <select bind:value={kind}>
				<option value="ot">optimal (quantiles)</option>
				<option value="ind">independent</option>
			</select></label
		>
		<label>time t <input type="range" min="0" max="1" step="0.01" bind:value={tSel} /> {tSel.toFixed(2)}</label>
		<label>segments <input type="range" min="0" max="120" step="1" bind:value={nSeg} /> {nSeg}</label>
		<label>seed <input type="range" min="1" max="30" step="1" bind:value={seed} /> {seed}</label>
	</div>
	<p class="readout">kinetic energy E|y − x|²: optimal {fmt(w2sq, 3)} (= W₂²) · independent {fmt(indCost, 3)}</p>
	{#if children}<div class="caption">{@render children()}</div>{/if}
</div>
