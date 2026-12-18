import { error } from '@sveltejs/kit';
import { citationLabel } from '@mvarble/mesearch-cms/runtime';
import { referenceHtml } from '@mvarble/mesearch-ui/server';
import site from '$site';
import { cms } from '$cms';
import { href } from '$lib/format';
import { html, titleHtml, toRef } from '$lib/server/refs';

export const entries = () => cms.chapters.list().map((chapter) => ({ slug: chapter.slug }));

export const load = ({ params }) => {
	const chapter = cms.chapters.get(params.slug);
	if (!chapter) error(404, `There is no chapter '${params.slug}'.`);

	const toc = (entry) => ({
		slug: entry.slug,
		depth: entry.depth,
		titleHtml: entry.label
			? `<span class="num">${entry.label}</span> ${html(chapter, entry.title)}`
			: html(chapter, entry.title),
		children: entry.children.map(toc),
	});
	const labels = new Map(
		cms
			.headings(chapter.filename)
			.filter((heading) => heading.label)
			.map((heading) => [heading.slug, heading.label]),
	);
	const outline = cms
		.outline(chapter.filename)
		.map(function label(entry) {
			return { ...entry, label: labels.get(entry.slug), children: entry.children.map(label) };
		})
		.map(toc);

	// The chapters of the same part, as a track down the left margin.
	const part = cms.parts().find((p) => p.chapters.includes(chapter.slug));
	const track = (part?.chapters ?? [])
		.map((slug) => cms.chapters.get(slug))
		.filter(Boolean)
		.map((c) => ({ key: c.key, url: href(c.key), titleHtml: titleHtml(c), label: c.label }));

	const previous = cms.chapters.previous(chapter.slug);
	const next = cms.chapters.next(chapter.slug);

	return {
		filename: chapter.filename,
		chapter: {
			key: chapter.key,
			label: chapter.label,
			appendix: chapter.appendix,
			part: chapter.part,
			title: chapter.title,
			titleHtml: titleHtml(chapter),
			summary: chapter.summary,
			readingMinutes: chapter.readingMinutes,
		},
		partTitle: part?.title ?? chapter.part,
		partUrl: `${href('')}#contents`,
		track,
		toc: outline,
		previous: previous ? toRef(previous) : undefined,
		next: next ? toRef(next) : undefined,
		references: cms.bibliography(chapter.key).map((citation) => ({
			id: `cite:${citation.key}`,
			label: citationLabel(citation),
			html: referenceHtml(citation, { ...site.katexMacros, ...chapter.katexMacros }),
		})),
	};
};
