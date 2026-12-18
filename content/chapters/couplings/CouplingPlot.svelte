<!--
    Couplings of the book's mixture with N(0, 1): independent, matched by
    sorting within batches, and optimal (monotone). Segments of coupled pairs,
    the quadratic cost, and Euler generation with the exact marginal velocity
    for the independent and optimal couplings.
-->
<script>
	import { DATA, pdf, sample, velocity, paths, w1, otToNormal, mapAt } from '$lib/sim/mixture.js';
	import { rng, normals, histogram } from '$lib/sim/random.js';
	import { scale, ticks, polyline, fmt } from '$lib/sim/plot.js';

	let { children } = $props();

	let coupling = $state('optimal');
	let logBatch = $state(1);
	let steps = $state(1);
	let nSeg = $state(40);
	let seed = $state(6);

	const XL = -4.5;
	const XH = 4.5;
	const W = 720;
	const H = 300;
	const left = { x0: 44, x1: 520, y0: 14, y1: H - 34 };
	const right = { x0: 550, x1: W - 10, y0: 14, y1: H - 34 };
	const sx = scale(0, 1, left.x0, left.x1);
	const sy = scale(XL, XH, left.y1, left.y0);
	const N = 1000;
	const map = otToNormal(DATA);
	const W2sq = (() => {
		let s = 0;
		const dx = (map.hi - map.lo) / map.n;
		for (let i = 0; i < map.n; i++) s += (map.T[i] - map.xs[i]) ** 2 * pdf(DATA, map.xs[i]) * dx;
		return s;
	})();
	let batch = $derived(Math.round(2 ** logBatch));

	// Pairs from the selected coupling.
	function pairs(u, g, count) {
		const out = [];
		if (coupling == 'independent') {
			for (let k = 0; k < count; k++) out.push([sample(DATA, u, g), g()]);
		} else if (coupling == 'optimal') {
			for (let k = 0; k < count; k++) {
				const x = sample(DATA, u, g);
				out.push([x, mapAt(map, x)]);
			}
		} else {
			while (out.length < count) {
				const xs = Array.from({ length: batch }, () => sample(DATA, u, g)).sort((a, b) => a - b);
				const ys = Array.from({ length: batch }, () => g()).sort((a, b) => a - b);
				// Shuffle the matched pairs so that the drawn ones are a random subset.
				const idx = Array.from({ length: batch }, (_, i) => i);
				for (let i = batch - 1; i > 0; i--) {
					const j = Math.floor(u() * (i + 1));
					[idx[i], idx[j]] = [idx[j], idx[i]];
				}
				for (const i of idx) if (out.length < count) out.push([xs[i], ys[i]]);
			}
		}
		return out;
	}

	// The straight field of the optimal coupling: v_t(x) = T(x0) - x0 where (1 - t) x0 + t T(x0) = x.
	function vOpt(t, x) {
		let lo = -8;
		let hi = 8;
		for (let k = 0; k < 50; k++) {
			const mid = 0.5 * (lo + hi);
			if ((1 - t) * mid + t * mapAt(map, mid) < x) lo = mid;
			else hi = mid;
		}
		const x0 = 0.5 * (lo + hi);
		return mapAt(map, x0) - x0;
	}

	let sim = $derived.by(() => {
		const u = rng(seed);
		const g = normals(u);
		const segs = pairs(u, g, nSeg);
		const many = pairs(u, g, 4000);
		const cost = many.reduce((s, [x, y]) => s + (y - x) ** 2, 0) / many.length;
		if (coupling == 'minibatch') return { segs, cost, flows: [], ends: null };
		const h = 1 / steps;
		const tg = Array.from({ length: steps + 1 }, (_, n) => n / steps);
		const flows = [];
		const ends = [];
		for (let k = 0; k < N; k++) {
			let x = g();
			const xs = k < 12 ? [x] : null;
			for (let n = steps; n > 0; n--) {
				const v = coupling == 'optimal' ? vOpt(tg[n], x) : velocity(DATA, paths.linear, tg[n], x);
				x -= h * v;
				if (xs) xs.push(x);
			}
			ends.push(x);
			if (xs) flows.push(xs.reverse());
		}
		return { segs, cost, flows, tg, ends };
	});

	const BINS = 45;
	const grid = Array.from({ length: 300 }, (_, j) => XL + ((j + 0.5) / 300) * (XH - XL));
	let hist = $derived(sim.ends ? histogram(sim.ends, XL, XH, BINS) : null);
	let dist = $derived(sim.ends ? w1(DATA, sim.ends) : NaN);
	let pmax = $derived(Math.max(...grid.map((x) => pdf(DATA, x)), ...(hist ?? [0])) * 1.1);
	let rx = $derived(scale(0, pmax, right.x0, right.x1));
	const clip = (y) => Math.max(XL - 1, Math.min(XH + 1, y));
</script>

<div class="figure">
	<svg viewBox="0 0 {W} {H}" role="img" aria-label="Segments of coupled pairs and generation by the marginal flow">
		<rect x="0" y="0" width={W} height={H} fill="var(--paper-raised)" />
		<rect x={left.x0} y={left.y0} width={left.x1 - left.x0} height={left.y1 - left.y0} fill="none" stroke="var(--rule)" />
		<clipPath id="cp-clip"><rect x={left.x0} y={left.y0} width={left.x1 - left.x0} height={left.y1 - left.y0} /></clipPath>
		<g clip-path="url(#cp-clip)">
			{#each sim.segs as [x, y], k (k)}
				<line x1={sx(0)} y1={sy(x)} x2={sx(1)} y2={sy(y)} stroke="var(--ink)" stroke-width="0.8" stroke-opacity="0.5" />
			{/each}
			{#each sim.flows as xs, k (k)}
				<path d={polyline(sim.tg.map(sx), xs.map((y) => sy(clip(y))))} fill="none" stroke="var(--series-2)" stroke-width="1.5" />
			{/each}
		</g>
		{#each ticks(0, 1, 5) as t (t)}
			<text x={sx(t)} y={left.y1 + 14} font-size="10" text-anchor="middle" fill="var(--muted)">{t}</text>
		{/each}
		{#each ticks(XL, XH, 6) as x (x)}
			<text x={left.x0 - 6} y={sy(x) + 3} font-size="10" text-anchor="end" fill="var(--muted)">{x}</text>
		{/each}
		<text x={(left.x0 + left.x1) / 2} y={H - 6} font-size="11" text-anchor="middle" fill="var(--muted)">time t: data at 0, reference at 1</text>
		<line x1={right.x0} x2={right.x0} y1={right.y0} y2={right.y1} stroke="var(--rule)" />
		{#if hist}
			{#each hist as v, i (i)}
				<rect x={right.x0} y={sy(XL + ((i + 1) * (XH - XL)) / BINS)} width={rx(v) - right.x0} height={(right.y1 - right.y0) / BINS} fill="var(--series-2)" fill-opacity="0.45" />
			{/each}
			<path d={polyline(grid.map((x) => rx(pdf(DATA, x))), grid.map(sy))} fill="none" stroke="var(--ink)" stroke-width="1.3" />
			<text x={(right.x0 + right.x1) / 2} y={H - 6} font-size="11" text-anchor="middle" fill="var(--muted)">generated vs data</text>
		{:else}
			<text x={(right.x0 + right.x1) / 2} y={(right.y0 + right.y1) / 2} font-size="11" text-anchor="middle" fill="var(--muted)">(no closed-form velocity)</text>
		{/if}
	</svg>
	<div class="controls">
		<label
			>coupling <select bind:value={coupling}>
				<option value="independent">independent</option>
				<option value="minibatch">sorted within batches</option>
				<option value="optimal">optimal (monotone)</option>
			</select></label
		>
		{#if coupling == 'minibatch'}
			<label>batch size <input type="range" min="0" max="9" step="1" bind:value={logBatch} /> {batch}</label>
		{:else}
			<label>Euler steps <input type="range" min="1" max="50" step="1" bind:value={steps} /> {steps}</label>
		{/if}
		<label>segments <input type="range" min="0" max="150" step="1" bind:value={nSeg} /> {nSeg}</label>
		<label>seed <input type="range" min="1" max="30" step="1" bind:value={seed} /> {seed}</label>
	</div>
	<p class="readout">
		quadratic cost of the coupling {fmt(sim.cost, 3)} · optimal W₂² {fmt(W2sq, 3)}{#if sim.ends}&nbsp;· 1-Wasserstein distance of the generated law to the data law {fmt(dist, 3)}{/if}
	</p>
	{#if children}<div class="caption">{@render children()}</div>{/if}
</div>
