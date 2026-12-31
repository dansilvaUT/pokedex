<script lang="ts">
	import  type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<section class="w-full max-w-lg space-y-6 rounded-3xl bg-white p-6 shadow-xl sm:p-8">
	{@render children()}
</section>