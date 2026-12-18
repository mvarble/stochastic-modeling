import { citationLabel } from '@mvarble/mesearch-cms/runtime';
import { referenceHtml } from '@mvarble/mesearch-ui/server';
import site from '$site';
import { cms } from '$cms';
import { href } from '$lib/format';
import { titleHtml, html } from '$lib/server/refs';

// The front page: the book's title, its preface, and the table of contents,
// with every chapter's numbered sections.
export const load = () => {
	const book = cms.book();
	const parts = cms.parts().map((part) => ({
		title: part.title,
		chapters: part.chapters
			.map((slug) => cms.chapters.get(slug))
			.filter(Boolean)
			.map((chapter) => ({
				url: href(chapter.key),
				label: chapter.label,
				titleHtml: titleHtml(chapter, false),
				sections: cms
					.headings(chapter.filename)
					.filter((heading) => heading.label)
					.map((heading) => ({
						url: `${href(chapter.key)}#${heading.slug}`,
						label: heading.label,
						titleHtml: html(chapter, heading.title),
					})),
			})),
	}));
	const references = cms.bibliography('').map((citation) => ({
		id: `cite:${citation.key}`,
		label: citationLabel(citation),
		html: referenceHtml(citation, site.katexMacros),
	}));
	return { filename: book.id, title: book.title, subtitle: book.subtitle, parts, references };
};
