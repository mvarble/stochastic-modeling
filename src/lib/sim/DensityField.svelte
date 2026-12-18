<!--
    A density p(t, x) drawn as shading over a rectangle of the (t, x) plane:
    one cell per grid point, its opacity proportional to the density. Used by
    the plots that show a law moving in time, so that they look alike.

        <DensityField density={(t, x) => ...} t0={0} t1={3} x0={-4} x1={4}
            box={{ x0: 40, x1: 500, y0: 10, y1: 260 }} />

    Time runs to the right and x upwards.
-->
<script>
	let { density, t0, t1, x0, x1, box, nt = 72, nx = 60, color = 'var(--series-1)', strength = 0.75 } = $props();

	let cells = $derived.by(() => {
		const out = [];
		let max = 0;
		const cw = (box.x1 - box.x0) / nt;
		const ch = (box.y1 - box.y0) / nx;
		for (let i = 0; i < nt; i++) {
			const t = t0 + ((i + 0.5) / nt) * (t1 - t0);
			for (let j = 0; j < nx; j++) {
				const x = x0 + ((j + 0.5) / nx) * (x1 - x0);
				const v = density(t, x);
				if (v > max) max = v;
				out.push({ k: i * nx + j, x: box.x0 + i * cw, y: box.y1 - (j + 1) * ch, v });
			}
		}
		return { out, max, cw, ch };
	});
</script>

{#each cells.out as c (c.k)}
	<rect
		x={c.x}
		y={c.y}
		width={cells.cw + 0.6}
		height={cells.ch + 0.6}
		style="fill: color-mix(in srgb, {color} {(100 * strength * Math.min(1, c.v / (0.6 * cells.max || 1))).toFixed(1)}%, var(--paper-raised))"
	/>
{/each}
