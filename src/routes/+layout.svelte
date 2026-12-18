<script>
	import '@mvarble/mesearch-ui/fonts';
	import 'katex/dist/katex.min.css';
	import '@mvarble/mesearch-markdown/styles/katex.css';
	import '@mvarble/mesearch-ui/styles/index.css';
	import '$lib/book.css';

	import { goto, invalidateAll } from '$app/navigation';
	import { Shell, configure } from '@mvarble/mesearch-ui';
	import Logo from '$lib/components/Logo.svelte';
	import site from '$site';
	import { href } from '$lib/format';
	import { base } from '$app/paths';

	let { children } = $props();

	configure({ lang: site.lang, kinds: { chapter: 'Chapter', appendix: 'Appendix', book: 'Book' } });

	if (import.meta.hot) {
		import.meta.hot.on('mesearch-cms:update', () => void invalidateAll());
	}
</script>

<svelte:head>
	{#if site.author}<meta name="author" content={site.author} />{/if}
</svelte:head>

<Shell
	title={site.title}
	home={href('')}
	links={[{ url: `${href('')}#contents`, label: 'Contents', icon: 'book' }]}
	search={`${base}/search.json`}
	navigate={goto}
>
	{#snippet logo()}<Logo />{/snippet}
	{@render children()}
</Shell>
