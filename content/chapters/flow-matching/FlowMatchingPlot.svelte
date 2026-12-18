<!--
    Interpolants between the book's mixture (t = 0) and N(0, 1) (t = 1) under
    the independent coupling: conditional paths for random pairs, and
    trajectories of the exact marginal velocity integrated backwards by Euler.
-->
<script>
	import DensityField from '$lib/sim/DensityField.svelte';
	import { DATA, pdf, noised, sample, velocity, paths, w1 } from '$lib/sim/mixture.js';
	import { rng, normals, histogram } from '$lib/sim/random.js';
	import { scale, ticks, polyline, fmt } from '$lib/sim/plot.js';

	let { children } = $props();

	const trig = {
		a: (t) => Math.cos((Math.PI * t) / 2),
		b: (t) => Math.sin((Math.PI * t) / 2),
		da: (t) => (-Math.PI / 2) * Math.sin((Math.PI * t) / 2),
		db: (t) => (Math.PI / 2) * Math.cos((Math.PI * t) / 2)
	};

	let which = $state('linear');
	let show = $state('both');
	let steps = $state(50);
	let nPaths = $state(16);
	let seed = $state(5);

	let path = $derived(which == 'linear' ? paths.linear : trig);

	const XL = -4.5;
	const XH = 4.5;
	const W = 720;
	const H = 300;
	const left = { x0: 44, x1: 520, y0: 14, y1: H - 34 };
	const right = { x0: 550, x1: W - 10, y0: 14, y1: H - 34 };
	const sx = scale(0, 1, left.x0, left.x1);
	const sy = scale(XL, XH, left.y1, left.y0);
	const N = 1000;
	const fine = Array.from({ length: 81 }, (_, n) => n / 80);

	let density = $derived((t, x) => pdf(noised(DATA, Math.max(path.a(t), 0), path.b(t)), x));

	let sim = $derived.by(() => {
		const u = rng(seed);
		const g = normals(u);
		const cond = [];
		for (let k = 0; k < nPaths; k++) {
			const x0 = sample(DATA, u, g);
			const z = g();
			cond.push(fine.map((t) => path.a(t) * x0 + path.b(t) * z));
		}
		const h = 1 / steps;
		const tg = Array.from({ length: steps + 1 }, (_, n) => n / steps);
		const flows = [];
		const ends = [];
		for (let k = 0; k < N; k++) {
			let x = g();
			const xs = k < nPaths ? [x] : null;
			for (let n = steps; n > 0; n--) {
				x -= h * velocity(DATA, path, tg[n], x);
				if (xs) xs.push(x);
			}
			ends.push(x);
			if (xs) flows.push(xs.reverse());
		}
		return { cond, tg, flows, ends };
	});

	const BINS = 45;
	const grid = Array.from({ length: 300 }, (_, j) => XL + ((j + 0.5) / 300) * (XH - XL));
	let hist = $derived(histogram(sim.ends, XL, XH, BINS));
	let dist = $derived(w1(DATA, sim.ends));
	let pmax = $derived(Math.max(...grid.map((x) => pdf(DATA, x)), ...hist) * 1.1);
	let rx = $derived(scale(0, pmax, right.x0, right.x1));
	const clip = (y) => Math.max(XL - 1, Math.min(XH + 1, y));
</script>

<div class="figure">
	<svg viewBox="0 0 {W} {H}" role="img" aria-label="Conditional paths and marginal flow trajectories of an interpolant">
		<rect x="0" y="0" width={W} height={H} fill="var(--paper-raised)" />
		<DensityField {density} t0={0} t1={1} x0={XL} x1={XH} box={left} />
		<clipPath id="fm-clip"><rect x={left.x0} y={left.y0} width={left.x1 - left.x0} height={left.y1 - left.y0} /></clipPath>
		<g clip-path="url(#fm-clip)">
			{#if show != 'flow'}
				{#each sim.cond as xs, k (k)}
					<path d={polyline(fine.map(sx), xs.map((y) => sy(clip(y))))} fill="none" stroke="var(--ink)" stroke-width="0.9" stroke-opacity="0.55" />
				{/each}
			{/if}
			{#if show != 'cond'}
				{#each sim.flows as xs, k (k)}
					<path d={polyline(sim.tg.map(sx), xs.map((y) => sy(clip(y))))} fill="none" stroke="var(--series-2)" stroke-width="1.3" stroke-opacity="0.9" />
				{/each}
			{/if}
		</g>
		{#each ticks(0, 1, 5) as t (t)}
			<text x={sx(t)} y={left.y1 + 14} font-size="10" text-anchor="middle" fill="var(--muted)">{t}</text>
		{/each}
		{#each ticks(XL, XH, 6) as x (x)}
			<text x={left.x0 - 6} y={sy(x) + 3} font-size="10" text-anchor="end" fill="var(--muted)">{x}</text>
		{/each}
		<text x={(left.x0 + left.x1) / 2} y={H - 6} font-size="11" text-anchor="middle" fill="var(--muted)">time t: data at 0, reference at 1</text>
		<line x1={right.x0} x2={right.x0} y1={right.y0} y2={right.y1} stroke="var(--rule)" />
		{#each hist as v, i (i)}
			<rect x={right.x0} y={sy(XL + ((i + 1) * (XH - XL)) / BINS)} width={rx(v) - right.x0} height={(right.y1 - right.y0) / BINS} fill="var(--series-2)" fill-opacity="0.45" />
		{/each}
		<path d={polyline(grid.map((x) => rx(pdf(DATA, x))), grid.map(sy))} fill="none" stroke="var(--ink)" stroke-width="1.3" />
		<text x={(right.x0 + right.x1) / 2} y={H - 6} font-size="11" text-anchor="middle" fill="var(--muted)">ends at t = 0 vs data</text>
	</svg>
	<div class="controls">
		<label
			>interpolant <select bind:value={which}>
				<option value="linear">linear</option>
				<option value="trig">trigonometric</option>
			</select></label
		>
		<label
			>show <select bind:value={show}>
				<option value="both">both</option>
				<option value="cond">conditional paths</option>
				<option value="flow">marginal flow</option>
			</select></label
		>
		<label>Euler steps <input type="range" min="1" max="200" step="1" bind:value={steps} /> {steps}</label>
		<label>curves shown <input type="range" min="0" max="60" step="1" bind:value={nPaths} /> {nPaths}</label>
		<label>seed <input type="range" min="1" max="30" step="1" bind:value={seed} /> {seed}</label>
	</div>
	<p class="readout">{N} backward trajectories · 1-Wasserstein distance of their endpoints to the data law {fmt(dist, 3)}</p>
	{#if children}<div class="caption">{@render children()}</div>{/if}
</div>
