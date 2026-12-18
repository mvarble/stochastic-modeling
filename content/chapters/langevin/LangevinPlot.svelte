<!--
    1000 independent chains of the unadjusted or Metropolis-adjusted Langevin
    algorithm on the asymmetric double well U(x) = (x² - 4)²/8 - 0.6x, started
    in the left well or from N(0, 1). The histogram after K steps is drawn
    against the target density.
-->
<script>
	import { rng, normals, histogram } from '$lib/sim/random.js';
	import { scale, ticks, polyline, fmt } from '$lib/sim/plot.js';

	let { children } = $props();

	let method = $state('ula');
	let logH = $state(-1.3);
	let logK = $state(2);
	let start = $state('left');
	let seed = $state(1);

	const N = 1000;
	const U = (x) => (x * x - 4) ** 2 / 8 - 0.6 * x;
	const dU = (x) => (x * (x * x - 4)) / 2 - 0.6;
	const XL = -4;
	const XH = 4;
	const NG = 400;
	const grid = Array.from({ length: NG }, (_, j) => XL + ((j + 0.5) / NG) * (XH - XL));
	const Z = grid.reduce((a, x) => a + Math.exp(-U(x)), 0) * ((XH - XL) / NG);
	const target = grid.map((x) => Math.exp(-U(x)) / Z);
	const rightMass = grid.reduce((a, x, j) => a + (x > 0 ? target[j] : 0), 0) * ((XH - XL) / NG);

	let run = $derived.by(() => {
		const h = 10 ** logH;
		const K = Math.round(10 ** logK);
		const u = rng(seed);
		const g = normals(u);
		const xs = new Float64Array(N);
		for (let i = 0; i < N; i++) xs[i] = start == 'left' ? -2 + 0.3 * g() : g();
		let acc = 0;
		const s = Math.sqrt(2 * h);
		const logq = (x, y) => -((y - x + h * dU(x)) ** 2) / (4 * h);
		for (let k = 0; k < K; k++) {
			for (let i = 0; i < N; i++) {
				const x = xs[i];
				const y = x - h * dU(x) + s * g();
				if (method == 'ula') {
					xs[i] = y;
				} else {
					const la = -U(y) + logq(y, x) + U(x) - logq(x, y);
					if (Math.log(u()) < la) {
						xs[i] = y;
						acc++;
					}
				}
			}
		}
		return { xs: Array.from(xs), K, h, acc: method == 'mala' ? acc / (N * K) : NaN };
	});

	const BINS = 60;
	let hist = $derived(histogram(run.xs, XL, XH, BINS));
	let right = $derived(run.xs.filter((x) => x > 0).length / N);
	let tv = $derived.by(() => {
		// Total variation between the histogram and the binned target.
		let d = 0;
		const w = (XH - XL) / BINS;
		for (let b = 0; b < BINS; b++) {
			let t = 0;
			for (let j = 0; j < NG; j++) if (Math.floor((grid[j] - XL) / w) == b) t += target[j] * ((XH - XL) / NG);
			d += Math.abs(hist[b] * w - t);
		}
		return d / 2;
	});

	const W = 720;
	const H = 260;
	const box = { x0: 44, x1: W - 12, y0: 14, y1: H - 30 };
	const sx = scale(XL, XH, box.x0, box.x1);
	let ymax = $derived(1.1 * Math.max(...target, ...hist));
	let sy = $derived(scale(0, ymax, box.y1, box.y0));
</script>

<div class="figure">
	<svg viewBox="0 0 {W} {H}" role="img" aria-label="Langevin chains sampling a double well">
		<rect x="0" y="0" width={W} height={H} fill="var(--paper-raised)" />
		{#each hist as v, b (b)}
			<rect
				x={sx(XL + (b * (XH - XL)) / BINS)}
				y={sy(v)}
				width={(box.x1 - box.x0) / BINS - 1}
				height={box.y1 - sy(v)}
				fill="var(--series-1)"
				fill-opacity="0.45"
			/>
		{/each}
		<path d={polyline(grid.map(sx), target.map(sy))} fill="none" stroke="var(--ink)" stroke-width="1.6" />
		<line x1={box.x0} x2={box.x1} y1={box.y1} y2={box.y1} stroke="var(--rule)" />
		{#each ticks(XL, XH, 8) as x (x)}
			<text x={sx(x)} y={box.y1 + 14} font-size="10" text-anchor="middle" fill="var(--muted)">{x}</text>
		{/each}
	</svg>
	<div class="controls">
		<label
			>algorithm <select bind:value={method}>
				<option value="ula">unadjusted (ULA)</option>
				<option value="mala">Metropolis-adjusted (MALA)</option>
			</select></label
		>
		<label
			>start <select bind:value={start}>
				<option value="left">left well</option>
				<option value="gauss">N(0, 1)</option>
			</select></label
		>
		<label>step h <input type="range" min="-3" max="-0.3" step="0.05" bind:value={logH} /> {fmt(run.h, 3)}</label>
		<label>steps K <input type="range" min="0" max="3.5" step="0.05" bind:value={logK} /> {run.K}</label>
		<label>seed <input type="range" min="1" max="20" step="1" bind:value={seed} /> {seed}</label>
	</div>
	<p class="readout">
		mass right of 0: chains {fmt(right, 3)}, target {fmt(rightMass, 3)} · total variation to target (binned) {fmt(tv, 3)}
		{#if method == 'mala'}· acceptance rate {fmt(run.acc, 3)}{/if}
	</p>
	{#if children}<div class="caption">{@render children()}</div>{/if}
</div>
