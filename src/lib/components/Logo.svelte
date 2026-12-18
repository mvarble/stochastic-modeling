<script>
	// The book's mark, drawn in the rail in place of the title's initials: two
	// data modes at t = 0 whose paths cross and spread into one Gaussian at the
	// final time. The rail supplies the tile (the accent colour); the strokes
	// mix the first two series colours into the accent's ink, so that the mark
	// reads in both themes. static/favicon.svg is the same drawing with fixed
	// colours.
	const MODES = [
		{ y: 10, ends: [4, 13.6, 23.2], series: 'var(--series-1)' },
		{ y: 22, ends: [8.8, 18.4, 28], series: 'var(--series-2)' },
	];
	const X0 = 6.5;
	const X1 = 26.5;
	const ink = (series) => `color-mix(in srgb, ${series} 50%, var(--accent-ink))`;
</script>

<svg class="logo" viewBox="0 0 32 32" aria-hidden="true">
	<defs>
		{#each MODES as mode, i}
			<linearGradient id="book-logo-{i}" gradientUnits="userSpaceOnUse" x1={X0} y1="0" x2={X1} y2="0">
				<stop offset="0" style:stop-color={ink(mode.series)} />
				<stop offset="1" style:stop-color={ink(mode.series)} style:stop-opacity="0.5" />
			</linearGradient>
		{/each}
	</defs>
	<g fill="none" stroke-width="2.3" stroke-linecap="round">
		{#each MODES as mode, i}
			<g stroke="url(#book-logo-{i})">
				{#each mode.ends as end}
					<path d="M{X0} {mode.y}C16.5 {mode.y} 18.5 {end} {X1} {end}" />
				{/each}
			</g>
		{/each}
	</g>
	{#each MODES as mode}
		<circle cx={X0} cy={mode.y} r="2.5" style:fill={ink(mode.series)} />
	{/each}
</svg>

<style>
	.logo {
		display: block;
		width: 100%;
		height: 100%;
	}
</style>
