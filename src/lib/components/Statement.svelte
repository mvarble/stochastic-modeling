<!--
    What a chapter imports to show a statement --- a theorem, a definition ---
    written as a document of its own in the chapter's `statements/` folder:

        import Statement from '$lib/components/Statement.svelte';
        import * as schur from './statements/schur-complement.md';

        <Statement {...schur} />

    The content layer numbers it along with the section's equations.
-->
<script>
	import { Statement } from '@mvarble/mesearch-ui';

	let props = $props();
</script>

<Statement {...props} />
