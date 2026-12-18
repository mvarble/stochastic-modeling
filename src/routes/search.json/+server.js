import { json } from '@sveltejs/kit';
import { cms } from '$cms';
import { href, plain } from '$lib/format';
import { html } from '$lib/server/refs';

export const prerender = true;
export const trailingSlash = 'never';

// Titles, summaries and section headings, for the search palette.
export const GET = () =>
	json(
		cms.chapters.list().map((chapter) => ({
			key: chapter.key,
			kind: chapter.appendix ? 'appendix' : 'chapter',
			url: href(chapter.key),
			title: `${chapter.label}. ${plain(chapter.title)}`,
			summary: plain(chapter.summary ?? ''),
			summaryHtml: html(chapter, chapter.summary ?? ''),
			headings: cms.headings(chapter.filename).map((heading) => ({
				title: `${heading.label ? heading.label + ' ' : ''}${plain(heading.title)}`,
				slug: heading.slug,
			})),
		})),
	);
