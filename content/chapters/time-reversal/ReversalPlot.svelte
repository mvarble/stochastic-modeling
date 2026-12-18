<!--
    The Ornstein–Uhlenbeck process (θ = 1) from the book's mixture, and the
    reversed processes of the family with parameter λ, solved by Euler–Maruyama
    with the exact score of the noised mixture, from N(0, 1) or from the exact
    law at time T. A histogram of where the reverse trajectories end.
-->
<script>
	import DensityField from '$lib/sim/DensityField.svelte';
	import { DATA, pdf, noised, sample, score, phi, w1 } from '$lib/sim/mixture.js';
	import { rng, normals, histogram } from '$lib/sim/random.js';
	import { scale, ticks, polyline, fmt } from '$lib/sim/plot.js';

	let { children } = $props();

	let lambda = $state(1);
	let T = $state(3);
	let steps = $state(100);
	let start = $state('reference');
	let nPaths = $state(20);
	let seed = $state(3);

	const XL = -4.5;
	const XH = 4.5;
	const W = 720;
	const H = 300;
	const left = { x0: 44, x1: 520, y0: 14, y1: H - 34 };
	const right = { x0: 550, x1: W - 10, y0: 14, y1: H - 34 };
	let sx = $derived(scale(0, T, left.x0, left.x1));
	const sy = scale(XL, XH, left.y1, left.y0);
	const N = 800;

	const law = (t) => {
		const a = Math.exp(-t);
		return noised(DATA, a, Math.sqrt(1 - a * a));
	};
	const density = (t, x) => pdf(law(t), x);

	let sim = $derived.by(() => {
		const u = rng(seed);
		const g = normals(u);
		const h = T / steps;
		const c = 1 + lambda * lambda;
		const noise = lambda * Math.sqrt(2 * h);
		const aT = Math.exp(-T);
		const bT = Math.sqrt(1 - aT * aT);
		const paths = [];
		const ends = [];
		for (let k = 0; k < N; k++) {
			let y = start == 'exact' ? aT * sample(DATA, u, g) + bT * g() : g();
			const xs = k < nPaths ? [y] : null;
			for (let n = 0; n < steps; n++) {
				const t = T - n * h;
				y += h * (y + c * score(law(t), y)) + noise * g();
				if (xs) xs.push(y);
			}
			ends.push(y);
			if (xs) paths.push(xs.reverse());
		}
		const tg = Array.from({ length: steps + 1 }, (_, n) => (n * T) / steps);
		return { tg, paths, ends };
	});

	// KL(μ_T | N(0, 1)) by quadrature.
	let kl = $derived.by(() => {
		const m = law(T);
		let s = 0;
		const n = 2000;
		const dx = 20 / n;
		for (let i = 0; i < n; i++) {
			const x = -10 + (i + 0.5) * dx;
			const p = pdf(m, x);
			if (p > 1e-300) s += p * Math.log(p / phi(x, 0, 1)) * dx;
		}
		return s;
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
	<svg viewBox="0 0 {W} {H}" role="img" aria-label="Reverse-time trajectories of the noised mixture and where they end">
		<rect x="0" y="0" width={W} height={H} fill="var(--paper-raised)" />
		<DensityField {density} t0={0} t1={T} x0={XL} x1={XH} box={left} />
		<clipPath id="rev-clip"><rect x={left.x0} y={left.y0} width={left.x1 - left.x0} height={left.y1 - left.y0} /></clipPath>
		<g clip-path="url(#rev-clip)">
			{#each sim.paths as xs, k (k)}
				<path d={polyline(sim.tg.map(sx), xs.map((y) => sy(clip(y))))} fill="none" stroke="var(--series-2)" stroke-width="1" stroke-opacity="0.85" />
			{/each}
		</g>
		{#each ticks(0, T, 6) as t (t)}
			<text x={sx(t)} y={left.y1 + 14} font-size="10" text-anchor="middle" fill="var(--muted)">{t}</text>
		{/each}
		{#each ticks(XL, XH, 6) as x (x)}
			<text x={left.x0 - 6} y={sy(x) + 3} font-size="10" text-anchor="end" fill="var(--muted)">{x}</text>
		{/each}
		<text x={(left.x0 + left.x1) / 2} y={H - 6} font-size="11" text-anchor="middle" fill="var(--muted)">forward time t (generation runs right to left)</text>
		<line x1={right.x0} x2={right.x0} y1={right.y0} y2={right.y1} stroke="var(--rule)" />
		{#each hist as v, i (i)}
			<rect
				x={right.x0}
				y={sy(XL + ((i + 1) * (XH - XL)) / BINS)}
				width={rx(v) - right.x0}
				height={(right.y1 - right.y0) / BINS}
				fill="var(--series-2)"
				fill-opacity="0.45"
			/>
		{/each}
		<path d={polyline(grid.map((x) => rx(pdf(DATA, x))), grid.map(sy))} fill="none" stroke="var(--ink)" stroke-width="1.3" />
		<text x={(right.x0 + right.x1) / 2} y={H - 6} font-size="11" text-anchor="middle" fill="var(--muted)">ends at t = 0 vs data</text>
	</svg>
	<div class="controls">
		<label>λ <input type="range" min="0" max="2" step="0.1" bind:value={lambda} /> {lambda.toFixed(1)}</label>
		<label>steps <input type="range" min="5" max="300" step="5" bind:value={steps} /> {steps}</label>
		<label>final time T <input type="range" min="0.3" max="5" step="0.1" bind:value={T} /> {T.toFixed(1)}</label>
		<label
			>start from <select bind:value={start}>
				<option value="reference">N(0, 1)</option>
				<option value="exact">the exact law at T</option>
			</select></label
		>
		<label>curves shown <input type="range" min="0" max="60" step="1" bind:value={nPaths} /> {nPaths}</label>
		<label>seed <input type="range" min="1" max="30" step="1" bind:value={seed} /> {seed}</label>
	</div>
	<p class="readout">
		{N} reverse trajectories · 1-Wasserstein distance of their endpoints to the data law {fmt(dist, 3)} · KL(μ<sub>T</sub> | N(0, 1)) = {kl < 1e-3 ? kl.toExponential(1) : fmt(kl, 3)}
	</p>
	{#if children}<div class="caption">{@render children()}</div>{/if}
</div>
