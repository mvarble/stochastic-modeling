<!--
    The Ornstein–Uhlenbeck process dx = -θ x dt + sqrt(2θ) dw from the book's
    mixture of three Gaussians. Left: the density p_t as shading over (t, x),
    with sample paths from the exact Gaussian transitions. Right: p_t at the
    selected time against the standard Gaussian, and their relative entropy.
-->
<script>
	import { DATA, pdf, noised, sample, phi } from '$lib/sim/mixture.js';
	import { rng, normals } from '$lib/sim/random.js';
	import { scale, ticks, polyline, fmt } from '$lib/sim/plot.js';

	let { children } = $props();

	let theta = $state(1);
	let tSel = $state(0.5);
	let nPaths = $state(12);
	let seed = $state(3);

	const TMAX = 3;
	const XL = -4.5;
	const XH = 4.5;
	const STEPS = 240;
	const W = 720;
	const H = 300;
	const left = { x0: 44, x1: 500, y0: 14, y1: H - 34 };
	const right = { x0: 530, x1: W - 10, y0: 14, y1: H - 34 };
	const sx = scale(0, TMAX, left.x0, left.x1);
	const sy = scale(XL, XH, left.y1, left.y0);

	const ab = (t) => {
		const a = Math.exp(-theta * t);
		return [a, Math.sqrt(1 - a * a)];
	};

	// Shading: a grid of cells, opacity proportional to the density.
	const NT = 72;
	const NX = 60;
	let cells = $derived.by(() => {
		const out = [];
		let max = 0;
		for (let i = 0; i < NT; i++) {
			const t = ((i + 0.5) / NT) * TMAX;
			const [a, b] = ab(t);
			const mix = noised(DATA, a, b);
			for (let j = 0; j < NX; j++) {
				const x = XL + ((j + 0.5) / NX) * (XH - XL);
				const v = pdf(mix, x);
				max = Math.max(max, v);
				out.push({ i, j, v });
			}
		}
		return out.map((c) => ({ ...c, o: Math.min(1, c.v / (0.6 * max)) }));
	});

	let paths = $derived.by(() => {
		const u = rng(seed);
		const g = normals(u);
		const dt = TMAX / STEPS;
		const a = Math.exp(-theta * dt);
		const b = Math.sqrt(1 - a * a);
		const out = [];
		for (let k = 0; k < nPaths; k++) {
			const xs = [sample(DATA, u, g)];
			for (let n = 1; n <= STEPS; n++) xs.push(a * xs[n - 1] + b * g());
			out.push(xs);
		}
		return out;
	});
	const tgrid = Array.from({ length: STEPS + 1 }, (_, n) => (n * TMAX) / STEPS);

	// Right panel: the slice at tSel and its relative entropy to N(0, 1).
	const NG = 400;
	const grid = Array.from({ length: NG }, (_, j) => XL + ((j + 0.5) / NG) * (XH - XL));
	let slice = $derived.by(() => {
		const [a, b] = ab(Math.max(tSel, 1e-4));
		const mix = noised(DATA, a, b);
		return grid.map((x) => pdf(mix, x));
	});
	let kl = $derived.by(() => {
		const dx = (XH - XL) / NG;
		let s = 0;
		slice.forEach((p, j) => {
			if (p > 1e-300) s += p * Math.log(p / phi(grid[j], 0, 1)) * dx;
		});
		return s;
	});
	let pmax = $derived(Math.max(1.1 * Math.max(...slice), 0.45));
	let rx = $derived(scale(0, pmax, right.x0, right.x1));
</script>

<div class="figure">
	<svg viewBox="0 0 {W} {H}" role="img" aria-label="An Ornstein–Uhlenbeck process noising a mixture of three Gaussians">
		<rect x="0" y="0" width={W} height={H} fill="var(--paper-raised)" />
		{#each cells as c (c.i * NX + c.j)}
			<rect
				x={sx((c.i / NT) * TMAX)}
				y={sy(XL + ((c.j + 1) / NX) * (XH - XL))}
				width={(left.x1 - left.x0) / NT + 0.8}
				height={(left.y1 - left.y0) / NX + 0.8}
				shape-rendering="crispEdges"
				fill="var(--series-1)"
				fill-opacity={0.75 * c.o}
			/>
		{/each}
		{#each paths as xs, k (k)}
			<path d={polyline(tgrid.map(sx), xs.map(sy))} fill="none" stroke="var(--ink)" stroke-width="0.8" stroke-opacity="0.7" />
		{/each}
		<line x1={sx(tSel)} x2={sx(tSel)} y1={left.y0} y2={left.y1} stroke="var(--series-2)" stroke-width="1.5" />
		{#each ticks(0, TMAX, 6) as t (t)}
			<text x={sx(t)} y={left.y1 + 14} font-size="10" text-anchor="middle" fill="var(--muted)">{t}</text>
		{/each}
		{#each ticks(XL, XH, 6) as x (x)}
			<text x={left.x0 - 6} y={sy(x) + 3} font-size="10" text-anchor="end" fill="var(--muted)">{x}</text>
		{/each}
		<text x={(left.x0 + left.x1) / 2} y={H - 6} font-size="11" text-anchor="middle" fill="var(--muted)">time t</text>

		<line x1={right.x0} x2={right.x0} y1={right.y0} y2={right.y1} stroke="var(--rule)" />
		<path
			d={'M' + right.x0 + ',' + sy(XL) + ' ' + polyline(slice.map(rx), grid.map(sy)).replace('M', 'L') + ' L' + right.x0 + ',' + sy(XH) + 'Z'}
			fill="var(--series-1)"
			fill-opacity="0.3"
			stroke="var(--series-1)"
			stroke-width="1.5"
		/>
		<path d={polyline(grid.map((x) => rx(phi(x, 0, 1))), grid.map(sy))} fill="none" stroke="var(--ink)" stroke-dasharray="4 3" stroke-width="1.2" />
		<text x={(right.x0 + right.x1) / 2} y={H - 6} font-size="11" text-anchor="middle" fill="var(--muted)">density at t = {tSel.toFixed(2)}</text>
	</svg>
	<div class="controls">
		<label>θ <input type="range" min="0.25" max="3" step="0.05" bind:value={theta} /> {theta.toFixed(2)}</label>
		<label>time t <input type="range" min="0" max={TMAX} step="0.01" bind:value={tSel} /> {tSel.toFixed(2)}</label>
		<label>paths <input type="range" min="0" max="40" step="1" bind:value={nPaths} /> {nPaths}</label>
		<label>seed <input type="range" min="1" max="30" step="1" bind:value={seed} /> {seed}</label>
	</div>
	<p class="readout">KL(p_t | N(0, 1)) = {fmt(kl, 3)} · α_t = e^(−θt) = {fmt(Math.exp(-theta * tSel), 3)}</p>
	{#if children}<div class="caption">{@render children()}</div>{/if}
</div>
