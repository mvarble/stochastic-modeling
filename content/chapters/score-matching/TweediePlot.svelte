<!--
    Denoising score matching for the book's mixture noised to level β: the
    scatter of regression targets, the exact score (or posterior mean), and a
    least-squares fit of a linear-plus-Gaussian-bumps model.
-->
<script>
	import { DATA, pdf, noised, sample, score, posterior } from '$lib/sim/mixture.js';
	import { rng, normals } from '$lib/sim/random.js';
	import { scale, ticks, polyline, fmt } from '$lib/sim/plot.js';

	let { children } = $props();

	let beta = $state(0.5);
	let logN = $state(3);
	let K = $state(12);
	let target = $state('score');
	let seed = $state(1);

	const XL = -4.5;
	const XH = 4.5;
	const W = 720;
	const H = 320;
	const box = { x0: 50, x1: W - 14, y0: 14, y1: H - 34 };
	const sx = scale(XL, XH, box.x0, box.x1);
	const grid = Array.from({ length: 400 }, (_, j) => XL + ((j + 0.5) / 400) * (XH - XL));

	// Features: 1, x, and K Gaussian bumps evenly spaced on [-4, 4].
	function features(x, k) {
		const f = [1, x];
		const w = 8 / Math.max(k - 1, 1);
		for (let j = 0; j < k; j++) {
			const c = k == 1 ? 0 : -4 + j * w;
			f.push(Math.exp(-0.5 * ((x - c) / w) ** 2));
		}
		return f;
	}

	// Solve (A + ridge I) c = r by Gaussian elimination with partial pivoting.
	function solve(A, r) {
		const n = r.length;
		const M = A.map((row, i) => [...row, r[i]]);
		for (let i = 0; i < n; i++) M[i][i] += 1e-6;
		for (let c = 0; c < n; c++) {
			let p = c;
			for (let i = c + 1; i < n; i++) if (Math.abs(M[i][c]) > Math.abs(M[p][c])) p = i;
			[M[c], M[p]] = [M[p], M[c]];
			for (let i = c + 1; i < n; i++) {
				const f = M[i][c] / M[c][c];
				for (let j = c; j <= n; j++) M[i][j] -= f * M[c][j];
			}
		}
		const x = new Array(n).fill(0);
		for (let i = n - 1; i >= 0; i--) {
			let s = M[i][n];
			for (let j = i + 1; j < n; j++) s -= M[i][j] * x[j];
			x[i] = s / M[i][i];
		}
		return x;
	}

	let fit = $derived.by(() => {
		const alpha = Math.sqrt(1 - beta * beta);
		const law = noised(DATA, alpha, beta);
		const n = Math.round(10 ** logN);
		const u = rng(seed);
		const g = normals(u);
		const xs = [];
		const zs = [];
		const x0s = [];
		for (let i = 0; i < n; i++) {
			const x0 = sample(DATA, u, g);
			const z = g();
			x0s.push(x0);
			zs.push(z);
			xs.push(alpha * x0 + beta * z);
		}
		// Regress -z / β on the features of x.
		const m = K + 2;
		const A = Array.from({ length: m }, () => new Array(m).fill(0));
		const r = new Array(m).fill(0);
		for (let i = 0; i < n; i++) {
			const f = features(xs[i], K);
			const y = -zs[i] / beta;
			for (let a = 0; a < m; a++) {
				r[a] += f[a] * y;
				for (let b = a; b < m; b++) A[a][b] += f[a] * f[b];
			}
		}
		for (let a = 0; a < m; a++) for (let b = 0; b < a; b++) A[a][b] = A[b][a];
		const coef = solve(A, r);
		const sfit = (x) => features(x, K).reduce((s, f, j) => s + f * coef[j], 0);
		// Population quantities by quadrature against the noised density.
		let J = 0;
		let E2 = 0;
		const q = 3000;
		const lo = -8;
		const dx = 16 / q;
		for (let i = 0; i < q; i++) {
			const x = lo + (i + 0.5) * dx;
			const p = pdf(law, x);
			const sc = score(law, x);
			J += (sfit(x) - sc) ** 2 * p * dx;
			E2 += sc * sc * p * dx;
		}
		const C = 1 / (beta * beta) - E2;
		return { alpha, law, xs, zs, x0s, sfit, J, C, loss: J + C };
	});

	let curves = $derived.by(() => {
		const { alpha, law, sfit } = fit;
		if (target == 'score') {
			return { exact: grid.map((x) => score(law, x)), fitted: grid.map(sfit) };
		}
		return {
			exact: grid.map((x) => posterior(DATA, alpha, beta, x).x0),
			fitted: grid.map((x) => (x + beta * beta * sfit(x)) / alpha)
		};
	});

	let yr = $derived.by(() => {
		const inside = grid.filter((x) => pdf(fit.law, x) > 0.01);
		const m = Math.max(...inside.map((x, i) => Math.abs(curves.exact[grid.indexOf(x)])), 1);
		return target == 'score' ? 1.4 * m : 4.5;
	});
	let sy = $derived(scale(-yr, yr, box.y1, box.y0));
	let pmax = $derived(Math.max(...grid.map((x) => pdf(fit.law, x))));
	let shade = $derived(
		'M' + sx(XL) + ',' + box.y1 + polyline(grid.map(sx), grid.map((x) => box.y1 - (0.45 * (box.y1 - box.y0) * pdf(fit.law, x)) / pmax)).replace('M', 'L') + 'L' + sx(XH) + ',' + box.y1 + 'Z'
	);
	let pts = $derived.by(() => {
		const out = [];
		const n = Math.min(fit.xs.length, 1500);
		for (let i = 0; i < n; i++) {
			const y = target == 'score' ? -fit.zs[i] / beta : fit.x0s[i];
			if (Math.abs(y) <= yr && fit.xs[i] > XL && fit.xs[i] < XH) out.push([sx(fit.xs[i]), sy(y)]);
		}
		return out;
	});
</script>

<div class="figure">
	<svg viewBox="0 0 {W} {H}" role="img" aria-label="Denoising score matching: regression targets, exact score and fitted score">
		<rect x="0" y="0" width={W} height={H} fill="var(--paper-raised)" />
		<path d={shade} fill="var(--series-1)" fill-opacity="0.18" />
		<line x1={box.x0} x2={box.x1} y1={sy(0)} y2={sy(0)} stroke="var(--rule)" />
		<line x1={box.x0} x2={box.x0} y1={box.y0} y2={box.y1} stroke="var(--rule)" />
		{#each pts as [x, y], i (i)}
			<circle cx={x} cy={y} r="1.4" fill="var(--muted)" fill-opacity="0.45" />
		{/each}
		<path d={polyline(grid.map(sx), curves.fitted.map((v) => sy(Math.max(-yr, Math.min(yr, v)))))} fill="none" stroke="var(--series-2)" stroke-width="2" />
		<path d={polyline(grid.map(sx), curves.exact.map((v) => sy(Math.max(-yr, Math.min(yr, v)))))} fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-dasharray="5 3" />
		{#each ticks(XL, XH, 9) as x (x)}
			<text x={sx(x)} y={box.y1 + 14} font-size="10" text-anchor="middle" fill="var(--muted)">{x}</text>
		{/each}
		{#each ticks(-yr, yr, 6) as y (y)}
			<text x={box.x0 - 6} y={sy(y) + 3} font-size="10" text-anchor="end" fill="var(--muted)">{y}</text>
		{/each}
		<text x={(box.x0 + box.x1) / 2} y={H - 6} font-size="11" text-anchor="middle" fill="var(--muted)">noised point x</text>
	</svg>
	<div class="controls">
		<label>noise level β <input type="range" min="0.1" max="0.95" step="0.01" bind:value={beta} /> {beta.toFixed(2)}</label>
		<label>sample size <input type="range" min="1.7" max="4.3" step="0.1" bind:value={logN} /> {Math.round(10 ** logN)}</label>
		<label>bumps <input type="range" min="0" max="30" step="1" bind:value={K} /> {K}</label>
		<label
			>show <select bind:value={target}>
				<option value="score">score and targets −z/β</option>
				<option value="denoiser">posterior mean and clean points</option>
			</select></label
		>
		<label>seed <input type="range" min="1" max="30" step="1" bind:value={seed} /> {seed}</label>
	</div>
	<p class="readout">
		denoising loss of the fit {fmt(fit.loss, 3)} · constant C {fmt(fit.C, 3)} · score-matching error J {fmt(fit.J, 4)}
	</p>
	{#if children}<div class="caption">{@render children()}</div>{/if}
</div>
