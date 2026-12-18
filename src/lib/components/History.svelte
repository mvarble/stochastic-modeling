<!--
    A historical aside, set apart from the mathematics it accompanies:

        import History from '$lib/components/History.svelte';

        <History title="Brown, Einstein and Wiener">

        In 1827 ...

        </History>

    Nothing numbered goes inside one, and nothing later depends on it.
-->
<script>
	let { title = '', children } = $props();
</script>

<aside class="history">
	<p class="history-label">Historical note{#if title}: {title}{/if}</p>
	{@render children?.()}
</aside>
