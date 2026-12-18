import { inlineHtml } from '@mvarble/mesearch-ui/server';
import site from '$site';
import { href, plain } from '$lib/format';

// A chapter's title as HTML, its math rendered with the site's macros and the
// chapter's own, with its number in front.
export const titleHtml = (chapter, withNumber = true) => {
	const title = inlineHtml(chapter.title, { ...site.katexMacros, ...chapter.katexMacros });
	if (!withNumber) return title;
	const label = chapter.appendix ? `${chapter.label}.` : `${chapter.label}.`;
	return `<span class="chapnum">${label}</span> ${title}`;
};

export const html = (chapter, text) =>
	inlineHtml(text, { ...site.katexMacros, ...(chapter?.katexMacros ?? {}) });

export const toRef = (chapter) => ({
	key: chapter.key,
	kind: chapter.appendix ? 'appendix' : 'chapter',
	url: href(chapter.key),
	title: `${chapter.label}. ${plain(chapter.title)}`,
	titleHtml: titleHtml(chapter),
});
