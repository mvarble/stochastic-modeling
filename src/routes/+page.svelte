<script>
	import { References } from '@mvarble/mesearch-ui';
	import site from '$site';

	let { data } = $props();
</script>

<svelte:head>
	<title>{site.title}</title>
</svelte:head>

<main id="main" class="book-front">
	<header>
		<h1>{data.title}</h1>
		{#if data.subtitle}<p class="subtitle">{data.subtitle}</p>{/if}
		{#if site.author}<p class="author">{site.author}</p>{/if}
	</header>

	<section class="prose preface">
		<data.Content />
	</section>

	<nav id="contents" class="contents" aria-label="Contents">
		<h2>Contents</h2>
		{#each data.parts as part (part.title)}
			<section class="part">
				<h3>{part.title}</h3>
				<ol>
					{#each part.chapters as chapter (chapter.url)}
						<li class="chapter">
							<a href={chapter.url}
								><span class="num">{chapter.label}.</span>
								<span>{@html chapter.titleHtml}</span></a
							>
							{#if chapter.sections.length}
								<ol class="sections">
									{#each chapter.sections as section (section.url)}
										<li>
											<a href={section.url}
												><span class="num">{section.label}</span>
												<span>{@html section.titleHtml}</span></a
											>
										</li>
									{/each}
								</ol>
							{/if}
						</li>
					{/each}
				</ol>
			</section>
		{/each}
	</nav>

	{#if data.references.length}
		<div class="front-references"><References entries={data.references} /></div>
	{/if}
</main>
