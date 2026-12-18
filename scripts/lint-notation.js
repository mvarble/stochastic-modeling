// Checks the chapters for the notational slips this book forbids and for
// markup that the pipeline mishandles. Exits non-zero on any finding.
//
// - A density named by its argument: `p(x|y)`, `p(y \mid x)` with a bare `p`.
//   A conditional density is `p_{\bfx \mid \bfy}(x \mid y)`.
// - A density subscripted by a point rather than by a quantity: `p_x(x)`,
//   `p_{x}`; the subscript names the uncertain quantity, `p_{\bfx}`. A time
//   or an index (`p_t`, `p_s`, `p_k`, ...) is allowed: `p_t` is the name of
//   the density of the marginal `\bfx_t`.
// - `*` in math (Prettier reads it as emphasis); write `\ast`.
// - Display math on the same line as its `$$`, or written with `\[ ... \]`.
//
// And the layout rules of mesearch's `markup.md` ("Laying out equations") and
// of this book's AGENTS.md that a pattern can catch:
//
// - A chain of equations in inline math, `$a = b = c$`; it is displayed.
// - An equation between stacked vectors in inline math; it is displayed.
// - In `aligned`, the `&` before the first relation of a row that holds
//   several; it goes before the last, `a = b &= c`.
// - A row written with commas, `[A, \; b]`; it is `[A \;\, b]`.
// - Two sentences on one line of prose; each sentence starts a new line.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[2] ?? 'content');
const files = [];
(function walk(dir) {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) walk(full);
		else if (/\.(md|svx)$/.test(entry.name)) files.push(full);
	}
})(root);

const rules = [
	{
		name: 'density named by its argument',
		test: (math) => /(?<![\\\w])p\s*\(\s*[^()]*?(\||\\mid|\\given)/.exec(math),
	},
	{
		name: 'density subscripted by a point, not a quantity',
		// A time or an index as subscript, as in the marginal density
		// `p_t(x)` of a process, names a function and is allowed.
		test: (math) => /(?<![\\\w])[pq]_\{?\s*(?![tsruknij]\b)[a-z]\s*\}?\s*\(/.exec(math),
	},
	{ name: '`*` in math; use \\ast', test: (math) => /(?<!\\)\*/.exec(math) },
	{
		name: 'row written with commas; write `[A \\;\\, b]`',
		test: (math) => /\[[^\[\]]*,\s*\\;[^\[\]]*\]/.exec(math),
	},
];

// Relations that make a chain, and those of them that make it one of equations.
const RELATION =
	/(?<![<>\\])=|\\(?:defeq|approx|equiv|propto|sim|simeq|cong|neq?|leq?|geq?|preceq|succeq|prec|succ)(?![a-zA-Z])|(?<!\\)[<>]/g;
const EQUALITY = /(?<![<>\\])=|\\(?:defeq|approx|equiv|simeq|cong)(?![a-zA-Z])/;

// Blank out every group `{...}`, `(...)`, `[...]` and `\{...\}`, so that what
// is left is the top level of the expression.
function topLevel(math) {
	let out = '';
	let depth = 0;
	for (let i = 0; i < math.length; i += 1) {
		const c = math[i];
		if (c === '\\' && (math[i + 1] === '{' || math[i + 1] === '}')) {
			depth += math[i + 1] === '{' ? 1 : -1;
			out += '  ';
			i += 1;
			continue;
		}
		if ('{(['.includes(c)) depth += 1;
		if (depth > 0 || '})]'.includes(c)) out += ' ';
		else out += c;
		if ('})]'.includes(c)) depth = Math.max(0, depth - 1);
	}
	return out;
}

// Inline math is a chain of equations when one comma-, `\quad`- or
// `\text{and}`-separated part of it holds two relations, one an equality.
function inlineChain(math) {
	const top = topLevel(math.replace(/\\text\{[^}]*\}/g, ' , ').replace(/\\q?quad/g, ' , '));
	return top.split(/,|;/).some((part) => {
		const relations = part.match(RELATION) ?? [];
		return relations.length >= 2 && EQUALITY.test(part);
	});
}

const inlineLayout = [
	{ name: 'chain of equations in inline math; display it', test: inlineChain },
	{
		name: 'equation between stacked vectors in inline math; display it',
		test: (math) => /\\begin\{bmatrix\}[^]*?\\\\/.test(math) && RELATION.test(topLevel(math)),
	},
];

// In a row of `aligned` with several relations, `&` must precede the last.
function ampersandFirst(row) {
	const at = row.search(/&\s*(=|\\(?:defeq|approx|le|ge|leq|geq|equiv|propto|sim)(?![a-zA-Z]))/);
	if (at < 0) return false;
	const before = topLevel(row.slice(0, at)).match(RELATION) ?? [];
	const after = topLevel(row.slice(at + 1)).match(RELATION) ?? [];
	return before.length === 0 && after.length >= 2 && row.slice(0, at).trim() !== '';
}

// Two sentences on one line of prose: a sentence end followed by a new
// sentence. Math, code and link targets are masked first.
const ABBREVIATIONS = /(?:\be\.g|\bi\.e|\bcf|\bet al|\bvs|\bresp|\bFig|\bEq|\bCh|\bSec|\bThm|\bVol|\bNo|\bpp|\bp|\bapprox|\b[A-Z])\.$/;
function sentenceBreaks(text) {
	const masked = text
		.replace(/^\s*(?:\d+[.)]|[-+*])\s+/, '')
		.replace(/`[^`]*`/g, 'CODE')
		.replace(/\$[^$]+\$/g, 'MATH')
		.replace(/\]\([^)]*\)/g, ']');
	const found = [];
	for (const m of masked.matchAll(/[.?!][)"'’”*_\]]*\s+(?=[A-Z[*(`$“‘]|MATH|CODE)/g)) {
		const before = masked.slice(0, m.index + 1);
		if (ABBREVIATIONS.test(before)) continue;
		found.push(m.index);
	}
	return found.length > 0;
}

let findings = 0;
const report = (file, line, message, text) => {
	findings += 1;
	console.log(`${path.relative(process.cwd(), file)}:${line}: ${message}\n    ${text.trim().slice(0, 160)}`);
};

for (const file of files) {
	const source = fs.readFileSync(file, 'utf8');
	const lines = source.split('\n');
	let inDisplay = false;
	let inFence = false;
	let inScript = false;
	let ignoreNext = false;
	let inFrontmatter = lines[0]?.trim() === '---';
	let aligned = false;
	lines.forEach((text, index) => {
		const line = index + 1;
		// `<!-- notation: deliberate -->` on its own line exempts the paragraph
		// that follows, for text that quotes a forbidden convention in order to
		// forbid it.
		if (/<!--\s*notation:\s*deliberate\s*-->/.test(text)) {
			ignoreNext = true;
			return;
		}
		if (ignoreNext) {
			if (!text.trim() && lines[index - 1]?.trim() && !/<!--/.test(lines[index - 1])) ignoreNext = false;
			return;
		}
		if (inFrontmatter) {
			if (index > 0 && text.trim() === '---') inFrontmatter = false;
			return;
		}
		if (/^\s*```/.test(text)) inFence = !inFence;
		if (inFence) return;
		if (/^\s*<script[\s>]/.test(text)) inScript = true;
		if (inScript) {
			if (/<\/script>/.test(text)) inScript = false;
			return;
		}
		if (/\\\[/.test(text) && !inDisplay && !/\$/.test(text)) {
			report(file, line, 'display math written with \\[ ... \\]', text);
		}
		const trimmed = text.trim();
		if (trimmed.startsWith('$$')) {
			if (trimmed != '$$') report(file, line, 'display math on the same line as `$$`', text);
			inDisplay = !inDisplay;
			return;
		}
		if (/\$\$/.test(text)) report(file, line, '`$$` not alone on its line', text);
		const segments = inDisplay ? [text] : [...text.matchAll(/\$([^$]+)\$/g)].map((m) => m[1]);
		for (const math of segments) {
			for (const rule of inDisplay ? rules : [...rules, ...inlineLayout]) {
				if (rule.test(math)) report(file, line, rule.name, math);
			}
		}
		if (inDisplay) {
			if (/\\begin\{aligned\}/.test(text)) aligned = true;
			if (aligned && ampersandFirst(text.replace(/\\\\\s*$/, ''))) {
				report(file, line, '`&` before the first relation; put it before the last', text);
			}
			if (/\\end\{aligned\}/.test(text)) aligned = false;
			return;
		}
		const prose = trimmed && !/^(\||<|#|<!--)/.test(trimmed);
		if (prose && sentenceBreaks(text)) {
			report(file, line, 'two sentences on one line; start each on a new line', text);
		}
	});
}

if (findings) {
	console.log(`\n${findings} finding(s).`);
	process.exit(1);
}
console.log(`notation: ${files.length} files, no findings`);
