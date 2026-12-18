<!--
    A proof, for a chapter to wrap one in:

        import Proof from '$lib/components/Proof.svelte';

        <Proof>

        Take any open cover ...

        </Proof>
-->
<script>
	import { Proof } from '@mvarble/mesearch-ui';

	let props = $props();
</script>

<Proof {...props} />
