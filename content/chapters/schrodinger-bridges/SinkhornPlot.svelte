<!--
    Entropic optimal transport between the book's mixture (vertical axis) and
    N(0, 1) (horizontal axis), discretised on a grid, by Sinkhorn's algorithm
    in the log domain. The shading is the current coupling; the dashed curve is
    the graph of the optimal map; the margins compare current and target
    marginals.
-->
<script>
	import { DATA, pdf, phi, otToNormal, mapAt } from '$lib/sim/mixture.js';
	import { scale, polyline, fmt } from '$lib/sim/plot.js';

	let { children } = $props();

	let logEps = $state(-0.7);
	let iters = $state(50);

	const n = 72;
	const L = -4.5;
	const R = 4.5;
	const pts = Array.from({ length: n }, (_, i) => L + ((i + 0.5) / n) * (R - L));
	const norm = (v) => {
		const s = v.reduce((a, b) => a + b, 0);
		return v.map((x) => x / s);
	};
	const mu = norm(pts.map((x) => pdf(DATA, x)));
	const nu = norm(pts.map((y) => phi(y, 0, 1)));
	const C = pts.map((x) => pts.map((y) => 0.5 * (x - y) ** 2));
	const map = otToNormal(DATA);
	const otCost = (() => {
		let s = 0;
		const dx = (map.hi - map.lo) / map.n;
		for (let i = 0; i < map.n; i++) s += 0.5 * (map.T[i] - map.xs[i]) ** 2 * pdf(DATA, map.xs[i]) * dx;
		return s;
	})();

	const lse = (arr) => {
		const m = Math.max(...arr);
		return m + Math.log(arr.reduce((a, v) => a + Math.exp(v - m), 0));
	};

	let result = $derived.by(() => {
		const eps = 10 ** logEps;
		const f = new Array(n).fill(0);
		const g = new Array(n).fill(0);
		const lmu = mu.map(Math.log);
		const lnu = nu.map(Math.log);
		for (let k = 0; k < iters; k++) {
			for (let i = 0; i < n; i++) f[i] = -eps * lse(pts.map((_, j) => lnu[j] + (g[j] - C[i][j]) / eps));
			for (let j = 0; j < n; j++) g[j] = -eps * lse(pts.map((_, i) => lmu[i] + (f[i] - C[i][j]) / eps));
		}
		let P = pts.map((_, i) => pts.map((_, j) => Math.exp(lmu[i] + lnu[j] + (f[i] + g[j] - C[i][j]) / eps)));
		const tot = P.flat().reduce((a, b) => a + b, 0);
		P = P.map((r) => r.map((v) => v / tot));
		const rows = P.map((r) => r.reduce((a, b) => a + b, 0));
		const cols = pts.map((_, j) => P.reduce((a, r) => a + r[j], 0));
		let cost = 0;
		for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) cost += P[i][j] * C[i][j];
		const err = rows.reduce((a, r, i) => a + Math.abs(r - mu[i]), 0) + cols.reduce((a, c, j) => a + Math.abs(c - nu[j]), 0);
		const max = Math.max(...P.flat());
		return { P, rows, cols, cost, err, max, eps };
	});

	const W = 720;
	const H = 380;
	const box = { x0: 150, x1: 470, y0: 10, y1: 330 };
	const cw = (box.x1 - box.x0) / n;
	const sxY = scale(L, R, box.x0, box.x1);
	const syX = scale(L, R, box.y1, box.y0);
	const lstrip = { x0: 60, x1: 140 };
	const bstrip = { y0: 336, y1: 376 };
	let mMax = $derived(1.15 * Math.max(...mu, ...result.rows));
	let nMax = $derived(1.15 * Math.max(...nu, ...result.cols));
	let lx = $derived(scale(0, mMax, lstrip.x1, lstrip.x0));
	let by = $derived(scale(0, nMax, bstrip.y1, bstrip.y0));
	const graphX = pts.filter((x) => x > -3.6 && x < 3.4);
</script>

<div class="figure">
	<svg viewBox="0 0 {W} {H}" role="img" aria-label="Entropic optimal coupling computed by Sinkhorn's algorithm">
		<rect x="0" y="0" width={W} height={H} fill="var(--paper-raised)" />
		{#each result.P as row, i (i)}
			{#each row as v, j (j)}
				<rect
					x={box.x0 + j * cw}
					y={box.y1 - (i + 1) * cw}
					width={cw + 0.6}
					height={cw + 0.6}
					style="fill: color-mix(in srgb, var(--series-1) {Math.min(100, (100 * v) / (0.7 * result.max)).toFixed(1)}%, var(--paper-raised))"
				/>
			{/each}
		{/each}
		<rect x={box.x0} y={box.y0} width={box.x1 - box.x0} height={box.y1 - box.y0} fill="none" stroke="var(--rule)" />
		<path d={polyline(graphX.map((x) => sxY(mapAt(map, x))), graphX.map(syX))} fill="none" stroke="var(--ink)" stroke-dasharray="4 3" stroke-width="1.2" />
		<path
			d={'M' + lstrip.x1 + ',' + syX(L) + polyline(mu.map(lx), pts.map(syX)).replace('M', 'L') + 'L' + lstrip.x1 + ',' + syX(R) + 'Z'}
			fill="var(--series-2)"
			fill-opacity="0.25"
		/>
		<path d={polyline(result.rows.map(lx), pts.map(syX))} fill="none" stroke="var(--series-2)" stroke-width="1.5" />
		<path
			d={'M' + sxY(L) + ',' + bstrip.y1 + polyline(pts.map(sxY), nu.map(by)).replace('M', 'L') + 'L' + sxY(R) + ',' + bstrip.y1 + 'Z'}
			fill="var(--series-3)"
			fill-opacity="0.25"
		/>
		<path d={polyline(pts.map(sxY), result.cols.map(by))} fill="none" stroke="var(--series-3)" stroke-width="1.5" />
		<text x={lstrip.x0} y={box.y0 + 10} font-size="10" fill="var(--muted)">data x</text>
		<text x={box.x1 + 8} y={bstrip.y0 + 16} font-size="10" fill="var(--muted)">Gaussian y</text>
		<g font-size="11" fill="var(--ink-soft)">
			<text x={box.x1 + 30} y={60}>ε = {fmt(result.eps, 3)}</text>
			<text x={box.x1 + 30} y={84}>iterations: {iters}</text>
			<text x={box.x1 + 30} y={116}>cost of coupling: {fmt(result.cost, 3)}</text>
			<text x={box.x1 + 30} y={136}>optimal cost W₂²/2: {fmt(otCost, 3)}</text>
			<text x={box.x1 + 30} y={168}>marginal error (ℓ¹): {result.err.toExponential(1)}</text>
		</g>
	</svg>
	<div class="controls">
		<label>log₁₀ ε <input type="range" min="-2" max="1" step="0.05" bind:value={logEps} /> {logEps.toFixed(2)}</label>
		<label>iterations <input type="range" min="0" max="300" step="1" bind:value={iters} /> {iters}</label>
	</div>
	{#if children}<div class="caption">{@render children()}</div>{/if}
</div>
