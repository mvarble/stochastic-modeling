<!--
    Generation from the book's mixture with the Ornstein–Uhlenbeck schedule
    (α = e^{-t}), with the exact score of the noised mixture, optionally
    perturbed by ε sin(2x) and optionally guided towards one component. Three
    samplers: Euler–Maruyama for the reversed equation, Euler for the
    probability flow, and the Euler scheme in the noise-to-signal ratio.
-->
<script>
	import DensityField from '$lib/sim/DensityField.svelte';
	import { DATA, pdf, noised, score, phi, w1 } from '$lib/sim/mixture.js';
	import { rng, normals, histogram } from '$lib/sim/random.js';
	import { scale, ticks, polyline, fmt } from '$lib/sim/plot.js';

	let { children } = $props();

	let sampler = $state('ddim');
	let steps = $state(20);
	let T = $state(4);
	let eps = $state(0);
	let cls = $state(-1);
	let wGuide = $state(1);
	let nPaths = $state(16);
	let seed = $state(4);

	const XL = -4.5;
	const XH = 4.5;
	const W = 720;
	const H = 300;
	const left = { x0: 44, x1: 520, y0: 14, y1: H - 34 };
	const right = { x0: 550, x1: W - 10, y0: 14, y1: H - 34 };
	let sx = $derived(scale(0, T, left.x0, left.x1));
	const sy = scale(XL, XH, left.y1, left.y0);
	const N = 1000;

	const ab = (t) => {
		const a = Math.exp(-t);
		return [a, Math.sqrt(1 - a * a)];
	};
	const law = (t) => {
		const [a, b] = ab(t);
		return noised(DATA, a, b);
	};
	const density = (t, x) => pdf(law(t), x);

	// Gradient of the log-probability of component c given the noised point.
	function logClassGrad(t, x, c) {
		const [a, b] = ab(t);
		const v = a * a * DATA.s[c] ** 2 + b * b;
		return -(x - a * DATA.m[c]) / v - score(law(t), x);
	}

	function model(t, x) {
		let s = score(law(t), x) + eps * Math.sin(2 * x);
		if (cls >= 0) s += wGuide * logClassGrad(t, x, cls);
		return s;
	}

	let sim = $derived.by(() => {
		const u = rng(seed);
		const g = normals(u);
		// Times 0 = t_0 < t_1 < ... < t_N = T, with t_1, ..., t_N uniform in log κ.
		const kap = (t) => Math.sqrt(Math.expm1(2 * t));
		const tOf = (k) => 0.5 * Math.log1p(k * k);
		const k0 = kap(Math.min(0.002, T / 2));
		const kT = kap(T);
		const tg = [0];
		for (let n = 1; n <= steps; n++) tg.push(steps == 1 ? T : tOf(k0 * (kT / k0) ** ((n - 1) / (steps - 1))));
		const paths = [];
		const ends = [];
		for (let k = 0; k < N; k++) {
			let x = g();
			const xs = k < nPaths ? [x] : null;
			for (let n = steps; n > 0; n--) {
				const t = tg[n];
				const t2 = tg[n - 1];
				const s = model(t, x);
				const h = t - t2;
				if (sampler == 'sde') x += h * (x + 2 * s) + Math.sqrt(2 * h) * g();
				else if (sampler == 'flow') x += h * (x + s);
				else {
					const [a, b] = ab(t);
					const [a2, b2] = ab(t2);
					const zhat = -b * s;
					const x0hat = (x - b * zhat) / a;
					x = a2 * x0hat + b2 * zhat;
				}
				if (xs) xs.push(x);
			}
			ends.push(x);
			if (xs) paths.push(xs.reverse());
		}
		return { tg, paths, ends };
	});

	// The two terms of the bound: KL(μ_T | N(0,1)) and ½ ∫ g² E|ε sin(2 x_t)|² dt with g² = 2.
	let bound = $derived.by(() => {
		const n = 1200;
		const dx = 20 / n;
		const m = law(T);
		let kl = 0;
		for (let i = 0; i < n; i++) {
			const x = -10 + (i + 0.5) * dx;
			const p = pdf(m, x);
			if (p > 1e-300) kl += p * Math.log(p / phi(x, 0, 1)) * dx;
		}
		let st = 0;
		if (eps > 0) {
			const nt = 60;
			for (let j = 0; j < nt; j++) {
				const t = ((j + 0.5) * T) / nt;
				const mt = law(t);
				let e = 0;
				for (let i = 0; i < 400; i++) {
					const x = -8 + (i + 0.5) * 0.04;
					e += pdf(mt, x) * Math.sin(2 * x) ** 2 * 0.04;
				}
				st += eps * eps * e * (T / nt);
			}
		}
		return { kl, st };
	});

	let target = $derived(cls < 0 ? (x) => pdf(DATA, x) : (x) => phi(x, DATA.m[cls], DATA.s[cls]));
	let targetMix = $derived(cls < 0 ? DATA : { w: [1], m: [DATA.m[cls]], s: [DATA.s[cls]] });
	const BINS = 45;
	const grid = Array.from({ length: 300 }, (_, j) => XL + ((j + 0.5) / 300) * (XH - XL));
	let hist = $derived(histogram(sim.ends, XL, XH, BINS));
	let dist = $derived(w1(targetMix, sim.ends));
	let pmax = $derived(Math.max(...grid.map(target), ...hist) * 1.1);
	let rx = $derived(scale(0, pmax, right.x0, right.x1));
	const clip = (y) => Math.max(XL - 1, Math.min(XH + 1, y));
</script>

<div class="figure">
	<svg viewBox="0 0 {W} {H}" role="img" aria-label="Diffusion-model samplers on the book's mixture">
		<rect x="0" y="0" width={W} height={H} fill="var(--paper-raised)" />
		<DensityField {density} t0={0} t1={T} x0={XL} x1={XH} box={left} />
		<clipPath id="dm-clip"><rect x={left.x0} y={left.y0} width={left.x1 - left.x0} height={left.y1 - left.y0} /></clipPath>
		<g clip-path="url(#dm-clip)">
			{#each sim.paths as xs, k (k)}
				<path d={polyline(sim.tg.map(sx), xs.map((y) => sy(clip(y))))} fill="none" stroke="var(--series-2)" stroke-width="1.1" stroke-opacity="0.85" />
			{/each}
		</g>
		{#each ticks(0, T, 6) as t (t)}
			<text x={sx(t)} y={left.y1 + 14} font-size="10" text-anchor="middle" fill="var(--muted)">{t}</text>
		{/each}
		{#each ticks(XL, XH, 6) as x (x)}
			<text x={left.x0 - 6} y={sy(x) + 3} font-size="10" text-anchor="end" fill="var(--muted)">{x}</text>
		{/each}
		<text x={(left.x0 + left.x1) / 2} y={H - 6} font-size="11" text-anchor="middle" fill="var(--muted)">time t (generation runs right to left)</text>
		<line x1={right.x0} x2={right.x0} y1={right.y0} y2={right.y1} stroke="var(--rule)" />
		{#each hist as v, i (i)}
			<rect x={right.x0} y={sy(XL + ((i + 1) * (XH - XL)) / BINS)} width={rx(v) - right.x0} height={(right.y1 - right.y0) / BINS} fill="var(--series-2)" fill-opacity="0.45" />
		{/each}
		<path d={polyline(grid.map((x) => rx(target(x))), grid.map(sy))} fill="none" stroke="var(--ink)" stroke-width="1.3" />
		<text x={(right.x0 + right.x1) / 2} y={H - 6} font-size="11" text-anchor="middle" fill="var(--muted)">ends at t = 0 vs target</text>
	</svg>
	<div class="controls">
		<label
			>sampler <select bind:value={sampler}>
				<option value="sde">reversed equation, Euler–Maruyama</option>
				<option value="flow">probability flow, Euler in t</option>
				<option value="ddim">probability flow, Euler in κ</option>
			</select></label
		>
		<label>steps <input type="range" min="1" max="200" step="1" bind:value={steps} /> {steps}</label>
		<label>final time T <input type="range" min="0.5" max="6" step="0.1" bind:value={T} /> {T.toFixed(1)}</label>
		<label>score error ε <input type="range" min="0" max="2" step="0.05" bind:value={eps} /> {eps.toFixed(2)}</label>
		<label
			>class <select bind:value={cls}>
				<option value={-1}>none</option>
				<option value={0}>left component</option>
				<option value={1}>middle component</option>
				<option value={2}>right component</option>
			</select></label
		>
		<label>guidance weight w <input type="range" min="0" max="5" step="0.1" bind:value={wGuide} /> {wGuide.toFixed(1)}</label>
		<label>curves shown <input type="range" min="0" max="60" step="1" bind:value={nPaths} /> {nPaths}</label>
		<label>seed <input type="range" min="1" max="30" step="1" bind:value={seed} /> {seed}</label>
	</div>
	<p class="readout">
		1-Wasserstein distance to the target {fmt(dist, 3)} · bound: KL(μ<sub>T</sub> | N(0, 1)) = {bound.kl < 1e-3 ? bound.kl.toExponential(1) : fmt(bound.kl, 3)}, score term {fmt(bound.st, 3)}
	</p>
	{#if children}<div class="caption">{@render children()}</div>{/if}
</div>
