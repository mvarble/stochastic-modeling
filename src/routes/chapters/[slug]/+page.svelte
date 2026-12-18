<script>
	import { Article, ArticleHeader, Pager, References, SequenceTrack, Toc } from '@mvarble/mesearch-ui';
	import site from '$site';
	import { href } from '$lib/format';

	let { data } = $props();
	let chapter = $derived(data.chapter);

	let crumbs = $derived([
		{ label: site.title, url: href('') },
		{ label: data.partTitle, url: data.partUrl },
	]);
</script>

<svelte:head>
	<title>{chapter.label}. {chapter.title} · {site.title}</title>
	{#if chapter.summary}<meta name="description" content={chapter.summary} />{/if}
</svelte:head>

{#snippet header()}
	<ArticleHeader {crumbs} titleHtml={chapter.titleHtml} readingMinutes={chapter.readingMinutes} />
{/snippet}

{#snippet chapters()}
	<SequenceTrack
		title={data.partTitle}
		url={data.partUrl}
		items={data.track}
		current={chapter.key}
		eyebrow="Part"
	/>
{/snippet}

{#snippet contents(folded)}
	<Toc entries={data.toc} label={folded ? 'Contents' : 'In this chapter'} />
{/snippet}

{#snippet footer()}
	<Pager label="Through the book" previous={data.previous} next={data.next} />
{/snippet}

{#snippet after()}
	<References entries={data.references} />
{/snippet}

<Article
	kind={chapter.appendix ? 'appendix' : 'chapter'}
	{header}
	{footer}
	left={data.track.length ? chapters : undefined}
	right={data.toc.length ? contents : undefined}
	leftLabel={data.partTitle}
	after={data.references.length ? after : undefined}
>
	<data.Content />
</Article>
