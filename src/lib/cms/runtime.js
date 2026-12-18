// The queries the routes call, over the snapshot the preset takes of the
// store. Nothing here reads files: it is bundled into the server build.
import { buildOutline, citationLabel } from '@mvarble/mesearch-cms/runtime';

export { citationLabel };

export function bind(snapshot) {
	const bySlug = new Map(snapshot.chapters.map((chapter) => [chapter.slug, chapter]));
	const order = snapshot.chapters.map((chapter) => chapter.slug);
	return {
		book: () => snapshot.book,
		parts: () => snapshot.parts,
		chapters: {
			list: () => snapshot.chapters,
			get: (slug) => bySlug.get(slug),
			previous: (slug) => bySlug.get(order[order.indexOf(slug) - 1]),
			next: (slug) => {
				const index = order.indexOf(slug);
				return index < 0 ? undefined : bySlug.get(order[index + 1]);
			},
		},
		headings: (filename) => snapshot.headings[filename] ?? [],
		outline: (filename) => buildOutline(snapshot.headings[filename] ?? []),
		bibliography: (pathname) => snapshot.bibliography[pathname] ?? [],
	};
}
