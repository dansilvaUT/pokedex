<script lang="ts">
	import type { Snippet } from 'svelte';
	import Nav from '$lib/components/shared/Nav/Nav.svelte';

	let { children }: { children: Snippet } = $props();
</script>

<div class="min-h-dvh bg-gray-50">
	<Nav />

	<main class="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
		{@render children()}
	</main>
</div>
