<!--
    The Ornstein–Uhlenbeck process (θ = 1) from the book's mixture, and its
    probability flow dx/dt = -x - ∇log p_t(x), with the exact score of the
    noised mixture. Modes: diffusion paths; the flow forwards from data; the
    flow backwards from N(0, 1) at time T, with a histogram of where many
    backward trajectories end.
-->
<script>
	import DensityField from '$lib/sim/DensityField.svelte';
	import { DATA, pdf, noised, sample, score } from '$lib/sim/mixture.js';
	import { rng, normals, histogram } from '$lib/sim/random.js';
	import { scale, ticks, polyline, fmt } from '$lib/sim/plot.js';
	import { w1 } from '$lib/sim/mixture.js';

	let { children } = $props();

	let mode = $state('flow-back');
	let T = $state(3);
	let nPaths = $state(24);
	let seed = $state(2);

	const XL = -4.5;
	const XH = 4.5;
	const W = 720;
	const H = 300;
	const left = { x0: 44, x1: 520, y0: 14, y1: H - 34 };
	const right = { x0: 550, x1: W - 10, y0: 14, y1: H - 34 };
	let sx = $derived(scale(0, T, left.x0, left.x1));
	const sy = scale(XL, XH, left.y1, left.y0);
	const STEPS = 160;

	const law = (t) => {
		const a = Math.exp(-t);
		return noised(DATA, a, Math.sqrt(1 - a * a));
	};
	const vel = (t, x) => -x - score(law(t), x);
	const density = (t, x) => pdf(law(t), x);

	// One RK4 trajectory from (t0, x) to t1, recorded at STEPS + 1 times.
	function trajectory(x, t0, t1) {
		const h = (t1 - t0) / STEPS;
		const xs = [x];
		let t = t0;
		for (let n = 0; n < STEPS; n++) {
			const k1 = vel(t, x);
			const k2 = vel(t + h / 2, x + (h / 2) * k1);
			const k3 = vel(t + h / 2, x + (h / 2) * k2);
			const k4 = vel(t + h, x + h * k3);
			x += (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
			t += h;
			xs.push(x);
		}
		return xs;
	}

	let sim = $derived.by(() => {
		const u = rng(seed);
		const g = normals(u);
		const tg = Array.from({ length: STEPS + 1 }, (_, n) => (n * T) / STEPS);
		if (mode == 'sde') {
			const dt = T / STEPS;
			const a = Math.exp(-dt);
			const b = Math.sqrt(1 - a * a);
			const paths = [];
			for (let k = 0; k < nPaths; k++) {
				const xs = [sample(DATA, u, g)];
				for (let n = 1; n <= STEPS; n++) xs.push(a * xs[n - 1] + b * g());
				paths.push(xs);
			}
			return { tg, paths, ends: null };
		}
		if (mode == 'flow-fwd') {
			const paths = [];
			for (let k = 0; k < nPaths; k++) paths.push(trajectory(sample(DATA, u, g), 0, T));
			return { tg, paths, ends: null };
		}
		// Backwards from N(0, 1) at time T: the drawn paths and many endpoints.
		const paths = [];
		const ends = [];
		for (let k = 0; k < 600; k++) {
			const xs = trajectory(g(), T, 0).reverse();
			if (k < nPaths) paths.push(xs);
			ends.push(xs[0]);
		}
		return { tg, paths, ends };
	});

	const BINS = 45;
	const grid = Array.from({ length: 300 }, (_, j) => XL + ((j + 0.5) / 300) * (XH - XL));
	let hist = $derived(sim.ends ? histogram(sim.ends, XL, XH, BINS) : null);
	let dist = $derived(sim.ends ? w1(DATA, sim.ends) : NaN);
	let pmax = $derived(Math.max(...grid.map((x) => pdf(DATA, x)), ...(hist ?? [0])) * 1.1);
	let rx = $derived(scale(0, pmax, right.x0, right.x1));
</script>

<div class="figure">
	<svg viewBox="0 0 {W} {H}" role="img" aria-label="Diffusion paths and the probability flow of the Ornstein–Uhlenbeck process">
		<rect x="0" y="0" width={W} height={H} fill="var(--paper-raised)" />
		<DensityField {density} t0={0} t1={T} x0={XL} x1={XH} box={left} />
		{#each sim.paths as xs, k (k)}
			<path
				d={polyline(sim.tg.map(sx), xs.map(sy))}
				fill="none"
				stroke={mode == 'sde' ? 'var(--ink)' : 'var(--series-2)'}
				stroke-width={mode == 'sde' ? 0.8 : 1.1}
				stroke-opacity="0.8"
			/>
		{/each}
		{#each ticks(0, T, 6) as t (t)}
			<text x={sx(t)} y={left.y1 + 14} font-size="10" text-anchor="middle" fill="var(--muted)">{t}</text>
		{/each}
		{#each ticks(XL, XH, 6) as x (x)}
			<text x={left.x0 - 6} y={sy(x) + 3} font-size="10" text-anchor="end" fill="var(--muted)">{x}</text>
		{/each}
		<text x={(left.x0 + left.x1) / 2} y={H - 6} font-size="11" text-anchor="middle" fill="var(--muted)">time t</text>
		<line x1={right.x0} x2={right.x0} y1={right.y0} y2={right.y1} stroke="var(--rule)" />
		{#if hist}
			{#each hist as h, i (i)}
				<rect
					x={right.x0}
					y={sy(XL + ((i + 1) * (XH - XL)) / BINS)}
					width={rx(h) - right.x0}
					height={(right.y1 - right.y0) / BINS}
					fill="var(--series-2)"
					fill-opacity="0.45"
				/>
			{/each}
			<path d={polyline(grid.map((x) => rx(pdf(DATA, x))), grid.map(sy))} fill="none" stroke="var(--ink)" stroke-width="1.3" />
			<text x={(right.x0 + right.x1) / 2} y={H - 6} font-size="11" text-anchor="middle" fill="var(--muted)">ends at t = 0 vs data</text>
		{:else}
			<text x={(right.x0 + right.x1) / 2} y={(right.y0 + right.y1) / 2} font-size="11" text-anchor="middle" fill="var(--muted)">(backward mode)</text>
		{/if}
	</svg>
	<div class="controls">
		<label
			>curves <select bind:value={mode}>
				<option value="sde">diffusion paths</option>
				<option value="flow-fwd">probability flow, forwards from data</option>
				<option value="flow-back">probability flow, backwards from N(0, 1)</option>
			</select></label
		>
		<label>final time T <input type="range" min="0.5" max="5" step="0.1" bind:value={T} /> {T.toFixed(1)}</label>
		<label>curves shown <input type="range" min="0" max="60" step="1" bind:value={nPaths} /> {nPaths}</label>
		<label>seed <input type="range" min="1" max="30" step="1" bind:value={seed} /> {seed}</label>
	</div>
	{#if sim.ends}
		<p class="readout">600 backward trajectories · 1-Wasserstein distance of their endpoints to the data law {fmt(dist, 3)}</p>
	{/if}
	{#if children}<div class="caption">{@render children()}</div>{/if}
</div>
