<script>
	import PokeballBackground from '$lib/components/shared/pokeballBackground/PokeballBackground.svelte';
	import { onNavigate } from '$app/navigation';

	onNavigate((navigation) => {
		if (!document.startViewTransition) return;

		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});

	let { children } = $props();
</script>

<div
	class="relative flex min-h-dvh flex-col items-center justify-center bg-gradient-to-br from-red-500 via-red-600 to-red-900 px-5 py-10"
>
	<PokeballBackground />

	<main class="relative z-10 w-full max-w-3xl">
		{@render children()}
	</main>
</div>
