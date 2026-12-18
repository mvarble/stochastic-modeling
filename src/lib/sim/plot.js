// Small helpers the SVG plots share: linear scales, tick values, and paths.

export const scale = (d0, d1, r0, r1) => (v) => r0 + ((v - d0) / (d1 - d0)) * (r1 - r0);

export function ticks(lo, hi, target = 5) {
	const raw = (hi - lo) / target;
	const p = 10 ** Math.floor(Math.log10(raw));
	const s = raw / p >= 5 ? 5 * p : raw / p >= 2 ? 2 * p : p;
	const out = [];
	for (let t = Math.ceil(lo / s) * s; t <= hi + 1e-9; t += s) out.push(Number((Math.round(t / s) * s).toPrecision(12)));
	return out;
}

// An SVG path through the points (xs[i], ys[i]), skipping non-finite values.
export function polyline(xs, ys) {
	let d = '';
	let pen = false;
	for (let i = 0; i < xs.length; i++) {
		if (!Number.isFinite(xs[i]) || !Number.isFinite(ys[i])) {
			pen = false;
			continue;
		}
		d += `${pen ? 'L' : 'M'}${xs[i].toFixed(1)},${ys[i].toFixed(1)}`;
		pen = true;
	}
	return d;
}

export const fmt = (v, digits = 2) => (Number.isFinite(v) ? v.toFixed(digits) : '–');
