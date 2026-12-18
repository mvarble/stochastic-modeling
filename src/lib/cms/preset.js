// The book's content layout, for `@mvarble/mesearch-cms`:
//
//     content/book.md                          title, preface, and `parts:` (the chapters in order)
//     content/chapters/<slug>/index.{md,svx}   one chapter per folder
//     content/chapters/<slug>/statements/*.md  `type: statement` documents a chapter shows
//     content/**/*.bib                         one bibliography
//
// Numbering is hierarchical. Chapter `c` is the c-th chapter of `parts:` (an
// appendix is lettered instead). A top-level `#` heading of a chapter opens
// section `c.s`. Inside a section, the numbered equations and the statements
// shown share one counter, `c.s.1`, `c.s.2`, ..., which starts afresh at the
// next section. Deeper headings are not numbered.
//
// The whole book is one scope, so `[](eq:slug)`, `[%full](statement:slug)`,
// `[](sec:slug)` and `[](chap:slug)` work from any chapter. Equation and
// statement slugs must therefore be unique across the book, and a clash is
// reported. A section is `sec:<chapter>/<slug>`, or `sec:<slug>` when no other
// chapter has a section with that anchor.
//
// The build runs `initialize` for every file, then `crossReference`, then
// `finalize`. Numbers need the chapters' order, which only the book file knows,
// and every reference needs the numbers, so the numbering happens once, at the
// start of the cross-reference pass, whichever file that pass meets first.

import { citationLabel } from '@mvarble/mesearch-cms/runtime';
import {
	bibtexDoctype,
	bibliographies,
	citations,
	defaultCrossReference,
	docRecord,
	equations,
	fileLinks,
	Frontmatter,
	pageLinks,
	parseHeadings,
	plainText,
	readingMinutes,
	referenceText,
	registerStatement,
	reportProblems,
	statements,
	TAG,
	walkDocument,
} from '@mvarble/mesearch-cms';

export const STATEMENT_COMPONENT = '$lib/components/Statement.svelte';
const MARKDOWN = /\.(md|svx)$/;
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function bookPreset(options = {}) {
	const contentDir = (options.contentDir ?? 'content').replace(/\/+$/, '');
	const base = options.base ?? '';
	const links = fileLinks({ contentDir, base, folderNames: ['index'] });
	const { url } = links;

	const bookPattern = new RegExp(`^${escape(contentDir)}/book\\.(md|svx)$`);
	const chapterPattern = new RegExp(
		`^${escape(contentDir)}/chapters/([^/]+)/index\\.(md|svx)$`,
	);
	const statementPattern = new RegExp(
		`^${escape(contentDir)}/chapters/[^/]+/statements/[^/]+\\.(md|svx)$`,
	);

	// The one scope every chapter shares: the book file's id.
	const scopeOf = (store) => store.collection('book').get('id');
	const chapters = (store) => store.collection('chapters');
	const ambiguous = (store) => {
		const meta = store.collection('book');
		if (!meta.has('ambiguous')) meta.set('ambiguous', new Set());
		return meta.get('ambiguous');
	};

	const book = {
		name: 'book',
		claims: (file) => bookPattern.test(file.id),
		initialize(store, file) {
			const fm = new Frontmatter(store.root, file.id, file.frontmatter, 'Book');
			const title = fm.requiredString('title');
			// `parts:` is a list of `{ title, chapters: [slug, ...] }`, and an
			// optional `appendices: [slug, ...]` follows them.
			const parts = (fm.optionalArray('parts') ?? []).map((part, index) => {
				if (!part || typeof part != 'object' || !Array.isArray(part.chapters)) {
					fm.reject('parts', 'a list of { title, chapters: [...] }');
					return { title: `Part ${index + 1}`, chapters: [] };
				}
				return {
					title: String(part.title ?? `Part ${index + 1}`),
					chapters: part.chapters.map(String),
				};
			});
			const appendices = fm.optionalStrings('appendices') ?? [];
			reportProblems(store, fm);
			store.addDoc(docRecord(file.id, 'book', { macros: fm.katexMacros() }));
			store.addPage({ pathname: '', doc: file.id, formats: { title, full: title } });
			store.scopes.set('book', file.id);
			store.scopeNames.set(file.id, 'the book');
			const meta = store.collection('book');
			meta.set('id', file.id);
			meta.set('title', title);
			meta.set('subtitle', fm.optionalString('subtitle') ?? '');
			meta.set('parts', parts);
			meta.set('appendices', appendices);
		},
		crossReference(store, file) {
			numberBook(store);
			defaultCrossReference(store, preset, file);
		},
		finalize: (store) => finalize(store),
	};

	const chapter = {
		name: 'chapter',
		claims: (file) => chapterPattern.test(file.id),
		initialize(store, file) {
			const slug = chapterPattern.exec(file.id)[1];
			const key = `chapters/${slug}`;
			const fm = new Frontmatter(store.root, file.id, file.frontmatter, 'Chapter');
			const title = fm.requiredString('title');
			const macros = fm.katexMacros();
			reportProblems(store, fm);
			// The scope is set once the book file is known, in `numberBook`;
			// until then the chapter is its own.
			store.addDoc(
				docRecord(file.id, 'chapter', {
					macros,
					headings: parseHeadings(file, { depth: 3, mathDelimiters: true }),
				}),
			);
			store.addPage({ pathname: key, doc: file.id, formats: { title, full: title } });
			const paragraph = file.mdast.children.find((node) => node.type == 'paragraph');
			chapters(store).set(slug, {
				slug,
				key,
				title,
				filename: file.id,
				katexMacros: macros,
				readingMinutes: readingMinutes(file.mdast.children),
				summaryNodes: paragraph ? [paragraph] : [],
				// Filled in by `numberBook`.
				label: '',
				part: '',
				appendix: false,
				sections: [],
			});
		},
		crossReference(store, file) {
			numberBook(store);
			defaultCrossReference(store, preset, file);
		},
	};

	// A statement file is registered when a chapter shows it, during the
	// numbering; it is cross-referenced like any document on a page.
	const statement = {
		name: 'statement',
		claims: (file) => statementPattern.test(file.id),
		crossReference(store, file) {
			numberBook(store);
			defaultCrossReference(store, preset, file);
		},
	};

	function numberBook(store) {
		const meta = store.collection('book');
		if (meta.get('numbered')) return;
		meta.set('numbered', true);
		const bookId = scopeOf(store);
		if (!bookId) {
			store.error(`${contentDir}/book.md`, `${contentDir}/book.md is missing; it orders the chapters.`);
			return;
		}
		const all = chapters(store);
		const order = [];
		for (const part of meta.get('parts')) {
			for (const slug of part.chapters) order.push({ slug, part: part.title, appendix: false });
		}
		for (const slug of meta.get('appendices')) order.push({ slug, part: 'Appendices', appendix: true });

		const listed = new Set();
		let chapterCount = 0;
		let appendixCount = 0;
		const sectionSlugs = new Map();
		for (const { slug, part, appendix } of order) {
			const entry = all.get(slug);
			if (!entry) {
				store.error(bookId, `${bookId}: lists chapter '${slug}', which has no ${contentDir}/chapters/${slug}/index.md.`);
				continue;
			}
			if (listed.has(slug)) {
				store.error(bookId, `${bookId}: lists chapter '${slug}' twice.`);
				continue;
			}
			listed.add(slug);
			entry.label = appendix ? LETTERS[appendixCount++] : String(++chapterCount);
			entry.part = part;
			entry.appendix = appendix;
			numberChapter(store, entry, bookId, sectionSlugs);
		}
		for (const entry of all.values()) {
			if (!listed.has(entry.slug)) {
				store.error(entry.filename, `${entry.filename}: not listed in ${bookId}, so it has no number.`);
			}
		}
	}

	// Walks a chapter's top-level nodes in reading order. A `#` heading opens a
	// section; anything else is walked for numbered equations and statements,
	// with the chapter's `<script>` blocks put in front so that the walk knows
	// what `<Statement {...x} />` refers to.
	function numberChapter(store, entry, bookId, sectionSlugs) {
		const file = store.file(entry.filename);
		const doc = store.docs.get(entry.filename);
		doc.scope = bookId;
		const headingSlugs = doc.headings;
		const scripts = file.mdast.children.filter(
			(node) => node.type == 'html' && /^\s*<script[\s>]/.test(node.value),
		);
		let headingIndex = 0;
		let section = 0;
		let item = 0;
		let complained = false;
		const next = () => {
			if (section == 0 && !complained) {
				complained = true;
				store.error(
					entry.filename,
					`${entry.filename}: a numbered equation or statement comes before the chapter's first \`#\` section; it would have no section to be numbered in.`,
				);
			}
			return `${entry.label}.${section}.${++item}`;
		};
		const target = { doc: file.id, scope: bookId, page: entry.key, host: file.id };
		const walk = (inner, at) =>
			walkDocument(inner, at, {
				isComponent: (specifier) => specifier == STATEMENT_COMPONENT,
				onMath(tex, where) {
					for (const [, slug] of tex.matchAll(TAG)) {
						if (store.anchor('equation', where.scope, slug)) {
							store.error(where.doc, `${where.doc}: equation '${slug}' is tagged twice in the book.`);
						}
						store.addAnchor({
							kind: 'equation',
							scope: where.scope,
							slug,
							label: next(),
							source: where.doc,
							page: where.page,
						});
					}
				},
				onImport(id, where) {
					if (store.hasFile(id)) {
						const imported = store.file(id);
						const slug = new Frontmatter(store.root, id, imported.frontmatter, 'Statement').slug();
						const clash = store.anchor('statement', where.scope, slug);
						if (clash && clash.source != id) {
							store.error(id, `${id}: statement slug '${slug}' is also used by ${clash.source}; statement slugs are book-wide.`);
						}
					}
					registerStatement(store, id, where, { next, walk, id: (slug) => `statement:${slug}` });
				},
			});

		for (const node of file.mdast.children) {
			if (node.type == 'heading' && node.depth <= 3) {
				const heading = headingSlugs[headingIndex++];
				if (node.depth == 1 && heading) {
					section += 1;
					item = 0;
					const label = `${entry.label}.${section}`;
					const anchor = {
						kind: 'section',
						scope: bookId,
						label,
						source: file.id,
						page: entry.key,
						data: { title: heading.title, slug: heading.slug },
					};
					// Always reachable as `sec:<chapter>/<slug>`; as `sec:<slug>`
					// only while no other chapter has a section of that name.
					store.addAnchor({ ...anchor, slug: `${entry.slug}/${heading.slug}` });
					if (sectionSlugs.has(heading.slug)) {
						ambiguous(store).add(heading.slug);
					} else {
						sectionSlugs.set(heading.slug, entry.filename);
						store.addAnchor({ ...anchor, slug: heading.slug });
					}
					entry.sections.push({ slug: heading.slug, label, title: heading.title });
				}
				continue;
			}
			if (node.type == 'html' && scripts.includes(node)) continue;
			walk({ id: file.id, mdast: { type: 'root', children: [...scripts, node] } }, target);
		}
	}

	// `[](sec:slug)` renders as "§2.3", `[](chap:slug)` as "Chapter 2" (or
	// "Appendix A"). Both accept `%label` and `%title` in their link text.
	const sections = {
		name: 'section',
		matchLink: (href) => (href.startsWith('sec:') ? href.slice('sec:'.length) : undefined),
		resolve(store, doc, written) {
			if (ambiguous(store).has(written)) return undefined;
			const anchor = store.anchor('section', scopeOf(store), written);
			if (!anchor) return undefined;
			return {
				label: anchor.label,
				title: anchor.data?.title ?? '',
				url: url(anchor.page, `#${anchor.data.slug}`),
			};
		},
		unresolved: (store, doc, written) =>
			ambiguous(store).has(written)
				? `${doc.id}: 'sec:${written}' is a section of several chapters; write 'sec:<chapter>/${written}'.`
				: `${doc.id}: 'sec:${written}' names no section of the book.`,
		rewriteLink(node, target) {
			node.url = target.url;
			rewriteText(node, `§${target.label}`, target);
		},
	};

	const chapterRefs = {
		name: 'chapter',
		matchLink: (href) => (href.startsWith('chap:') ? href.slice('chap:'.length) : undefined),
		resolve(store, doc, written) {
			const entry = chapters(store).get(written);
			if (!entry || !entry.label) return undefined;
			const name = entry.appendix ? 'Appendix' : 'Chapter';
			return { label: entry.label, title: entry.title, full: `${name} ${entry.label}`, url: url(entry.key) };
		},
		unresolved: (store, doc, written) => `${doc.id}: 'chap:${written}' names no chapter of the book.`,
		rewriteLink(node, target) {
			node.url = target.url;
			rewriteText(node, target.full, target);
		},
	};

	function finalize(store) {
		for (const entry of chapters(store).values()) {
			entry.summary = plainText(entry.summaryNodes, referenceText(store, entry.filename));
		}
	}

	const preset = {
		name: 'book',
		contentDir,
		include: (id) => MARKDOWN.test(id) || id.endsWith('.bib'),
		doctypes: [book, chapter, statement, bibtexDoctype()],
		resolvers: [
			equations({ url: (page, slug) => url(page, `#eq:${slug}`) }),
			statements({ url: (page, slug) => url(page, `#statement:${slug}`) }),
			sections,
			chapterRefs,
			citations({ url: (key) => `#cite:${key}` }),
			pageLinks(links),
		],
		headingDepth: 3,
		runtime: new URL('./runtime.js', import.meta.url),
		snapshot(store) {
			const meta = store.collection('book');
			const byPart = new Map();
			const entries = [...chapters(store).values()]
				.filter((entry) => entry.label)
				.map(({ summaryNodes, ...entry }) => entry);
			const order = [];
			for (const part of meta.get('parts') ?? []) order.push(...part.chapters);
			order.push(...(meta.get('appendices') ?? []));
			entries.sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
			for (const entry of entries) {
				if (!byPart.has(entry.part)) byPart.set(entry.part, []);
				byPart.get(entry.part).push(entry.slug);
			}
			// Each heading carries its section number, if it has one.
			const headings = {};
			for (const [id, doc] of store.docs) {
				const entry = entries.find((chapter) => chapter.filename == id);
				const labels = new Map((entry?.sections ?? []).map((s) => [s.slug, s.label]));
				headings[id] = doc.headings.map((heading) => ({
					...heading,
					label: labels.get(heading.slug),
				}));
			}
			return {
				book: {
					id: meta.get('id'),
					title: meta.get('title') ?? 'Book',
					subtitle: meta.get('subtitle') ?? '',
					macros: store.docs.get(meta.get('id'))?.macros ?? {},
				},
				parts: [...byPart].map(([title, slugs]) => ({ title, chapters: slugs })),
				chapters: entries,
				headings,
				bibliography: { ...bibliographies(store), '': frontCitations(store, meta.get('id')) },
			};
		},
	};
	return preset;
}

// mesearch's `bibliographies` skips the page whose pathname is '', which here is
// the front page; collect what the preface cites the same way.
function frontCitations(store, bookId) {
	if (!bookId) return [];
	const all = store.collection('citations');
	const cited = new Map();
	for (const ref of store.refsOf(bookId)) {
		if (ref.resolver != 'citation') continue;
		const citation = all.get(ref.target.key);
		if (citation) cited.set(citation.key, citation);
	}
	return [...cited.values()].sort(
		(a, b) => citationLabel(a).localeCompare(citationLabel(b)) || a.key.localeCompare(b.key)
	);
}

function rewriteText(node, fallback, target) {
	const [child] = node.children;
	if (node.children.length == 0 || (node.children.length == 1 && child?.type == 'text' && !child.value)) {
		node.children = [{ type: 'text', value: fallback }];
		return;
	}
	if (node.children.length == 1 && child?.type == 'text') {
		child.value = child.value
			.replaceAll('%full', fallback)
			.replaceAll('%label', target.label)
			.replaceAll('%title', target.title ?? '');
	}
}

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
