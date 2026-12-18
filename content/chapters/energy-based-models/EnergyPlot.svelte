<!--
    Polynomial energies E(x) = sum_j θ_j (x/3)^j fitted to samples from the
    book's mixture by maximum likelihood (Newton, quadrature for Z), score
    matching (a linear system), and contrastive divergence with k ULA steps.
-->
<script>
	import { DATA, pdf, sample } from '$lib/sim/mixture.js';
	import { rng, normals, histogram } from '$lib/sim/random.js';
	import { scale, ticks, polyline, fmt } from '$lib/sim/plot.js';

	let { children } = $props();

	let K = $state(6);
	let k = $state(1);
	let logN = $state(2.7);
	let seed = $state(1);

	const S = 3;
	const T = (x, K) => Array.from({ length: K }, (_, j) => (x / S) ** (j + 1));
	const dT = (x, K) => Array.from({ length: K }, (_, j) => ((j + 1) * (x / S) ** j) / S);
	const d2T = (x, K) => Array.from({ length: K }, (_, j) => (j >= 1 ? ((j + 1) * j * (x / S) ** (j - 1)) / (S * S) : 0));
	const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);

	function solve(A, r) {
		const n = r.length;
		const M = A.map((row, i) => [...row, r[i]]);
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

	const G = Array.from({ length: 801 }, (_, i) => -8 + i * 0.02);
	function moments(th) {
		const K = th.length;
		const E = G.map((x) => dot(th, T(x, K)));
		const m = Math.min(...E);
		const w = E.map((e) => Math.exp(-(e - m)));
		const Z = w.reduce((a, b) => a + b, 0);
		const mean = new Array(K).fill(0);
		const C = Array.from({ length: K }, () => new Array(K).fill(0));
		G.forEach((x, i) => {
			const t = T(x, K);
			const q = w[i] / Z;
			for (let a = 0; a < K; a++) {
				mean[a] += q * t[a];
				for (let b = 0; b <= a; b++) C[a][b] += q * t[a] * t[b];
			}
		});
		for (let a = 0; a < K; a++)
			for (let b = 0; b <= a; b++) {
				C[a][b] -= mean[a] * mean[b];
				C[b][a] = C[a][b];
			}
		return { mean, C, logZ: Math.log(Z * 0.02) - m };
	}
	const logZ = (th) => moments(th).logZ;
	const normalisable = (th) => th[th.length - 1] > 0;
	function kl(th) {
		if (!normalisable(th)) return NaN;
		const lz = logZ(th);
		let s = 0;
		for (const x of G) {
			const p = pdf(DATA, x);
			if (p > 1e-300) s += p * (Math.log(p) + dot(th, T(x, th.length)) + lz) * 0.02;
		}
		return s;
	}
	function density(th) {
		const lz = logZ(th);
		return (x) => Math.exp(-dot(th, T(x, th.length)) - lz);
	}
	function gaussianStart(xs, K) {
		const n = xs.length;
		const m = xs.reduce((a, b) => a + b, 0) / n;
		const v = xs.reduce((a, b) => a + (b - m) ** 2, 0) / n;
		const th = new Array(K).fill(0);
		th[0] = (-S * m) / v;
		th[1] = (S * S) / (2 * v);
		return th;
	}

	let data = $derived.by(() => {
		const u = rng(seed);
		const g = normals(u);
		return Array.from({ length: Math.round(10 ** logN) }, () => sample(DATA, u, g));
	});

	let fits = $derived.by(() => {
		const xs = data;
		const n = xs.length;
		// Score matching: A θ = b.
		const A = Array.from({ length: K }, () => new Array(K).fill(0));
		const b = new Array(K).fill(0);
		for (const x of xs) {
			const d = dT(x, K);
			const d2 = d2T(x, K);
			for (let i = 0; i < K; i++) {
				b[i] += d2[i] / n;
				for (let j = 0; j < K; j++) A[i][j] += (d[i] * d[j]) / n;
			}
		}
		const sm = solve(A, b);
		// Maximum likelihood: Newton with backtracking, degree raised two at a time.
		let th = gaussianStart(xs, 2);
		for (let deg = 2; deg <= K; deg += 2) {
			if (deg > 2) th = [...th, 0, 1e-4];
			const tbar = new Array(deg).fill(0);
			for (const x of xs) T(x, deg).forEach((v, i) => (tbar[i] += v / n));
			const obj = (t) => (normalisable(t) ? dot(t, tbar) + logZ(t) : Infinity);
			for (let it = 0; it < 60; it++) {
				const { mean, C, logZ: lz } = moments(th);
				const f0 = dot(th, tbar) + lz;
				for (let i = 0; i < deg; i++) C[i][i] += 1e-10;
				const step = solve(
					C,
					tbar.map((v, i) => v - mean[i])
				);
				let a = 1;
				let moved = false;
				while (a > 1e-6) {
					const nt = th.map((v, i) => v - a * step[i]);
					if (obj(nt) < f0) {
						th = nt;
						moved = true;
						break;
					}
					a /= 2;
				}
				if (!moved) break;
			}
		}
		return { sm, mle: th };
	});

	let cdFit = $derived.by(() => {
		const xs = data;
		const n = xs.length;
		const tbar = new Array(K).fill(0);
		for (const x of xs) T(x, K).forEach((v, i) => (tbar[i] += v / n));
		let t = gaussianStart(xs, K);
		const u = rng(seed + 100);
		const g = normals(u);
		const h = 0.05;
		const sd = Math.sqrt(2 * h);
		for (let it = 0; it < 300; it++) {
			const tn = new Array(K).fill(0);
			for (const x0 of xs) {
				let x = x0;
				for (let j = 0; j < k; j++) x += -h * dot(t, dT(x, K)) + sd * g();
				T(x, K).forEach((v, i) => (tn[i] += v / n));
			}
			const lr = 5 / (1 + it / 100);
			t = t.map((v, i) => v - lr * (tbar[i] - tn[i]));
			if (t[K - 1] < 1e-3) t[K - 1] = 1e-3;
		}
		return t;
	});

	const XL = -4.5;
	const XH = 4.5;
	const W = 720;
	const H = 300;
	const box = { x0: 44, x1: W - 14, y0: 14, y1: H - 34 };
	const sx = scale(XL, XH, box.x0, box.x1);
	const grid = Array.from({ length: 400 }, (_, j) => XL + ((j + 0.5) / 400) * (XH - XL));
	const BINS = 60;
	let hist = $derived(histogram(data, XL, XH, BINS));
	let curves = $derived.by(() => {
		const out = [];
		out.push({ name: 'maximum likelihood', color: 'var(--series-1)', th: fits.mle });
		out.push({ name: 'score matching', color: 'var(--series-3)', th: fits.sm });
		out.push({ name: `contrastive divergence, k = ${k}`, color: 'var(--series-2)', th: cdFit });
		return out.map((c) => ({ ...c, kl: kl(c.th), ys: normalisable(c.th) ? grid.map(density(c.th)) : null }));
	});
	let ymax = $derived(1.15 * Math.max(...grid.map((x) => pdf(DATA, x)), ...hist));
	let sy = $derived(scale(0, ymax, box.y1, box.y0));
</script>

<div class="figure">
	<svg viewBox="0 0 {W} {H}" role="img" aria-label="Energy-based models fitted by three methods">
		<rect x="0" y="0" width={W} height={H} fill="var(--paper-raised)" />
		{#each hist as v, i (i)}
			<rect x={sx(XL + (i * (XH - XL)) / BINS)} y={sy(v)} width={(box.x1 - box.x0) / BINS} height={box.y1 - sy(v)} fill="var(--muted)" fill-opacity="0.22" />
		{/each}
		<path d={polyline(grid.map(sx), grid.map((x) => sy(pdf(DATA, x))))} fill="none" stroke="var(--ink)" stroke-width="1.2" stroke-dasharray="4 3" />
		{#each curves as c (c.name)}
			{#if c.ys}
				<path d={polyline(grid.map(sx), c.ys.map((y) => sy(Math.min(y, ymax * 1.05))))} fill="none" stroke={c.color} stroke-width="2" />
			{/if}
		{/each}
		<line x1={box.x0} x2={box.x1} y1={box.y1} y2={box.y1} stroke="var(--rule)" />
		{#each ticks(XL, XH, 9) as x (x)}
			<text x={sx(x)} y={box.y1 + 14} font-size="10" text-anchor="middle" fill="var(--muted)">{x}</text>
		{/each}
		{#each curves as c, i (c.name)}
			<line x1={box.x0 + 10} x2={box.x0 + 30} y1={box.y0 + 10 + 16 * i} y2={box.y0 + 10 + 16 * i} stroke={c.color} stroke-width="2" />
			<text x={box.x0 + 36} y={box.y0 + 14 + 16 * i} font-size="11" fill="var(--ink)">{c.name}</text>
		{/each}
	</svg>
	<div class="controls">
		<label>degree K <input type="range" min="2" max="8" step="2" bind:value={K} /> {K}</label>
		<label>CD steps k <input type="range" min="1" max="30" step="1" bind:value={k} /> {k}</label>
		<label>sample size <input type="range" min="2" max="3.3" step="0.1" bind:value={logN} /> {Math.round(10 ** logN)}</label>
		<label>seed <input type="range" min="1" max="30" step="1" bind:value={seed} /> {seed}</label>
	</div>
	<p class="readout">
		relative entropy from the data law:
		{#each curves as c, i (c.name)}{i > 0 ? ' · ' : ' '}{c.name.split(',')[0]} {Number.isFinite(c.kl) ? fmt(c.kl, 3) : 'not normalisable'}{/each}
	</p>
	{#if children}<div class="caption">{@render children()}</div>{/if}
</div>
