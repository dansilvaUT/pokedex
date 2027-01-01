<script lang="ts">
	import type { PageProps } from './$types';
	import Pokemon from '$lib/components/pokemon/Pokemon.svelte';
	import { resolve } from '$app/paths';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>My Pokédex</title>
</svelte:head>

<section class="space-y-6">
	<header>
		<h1 class="text-3xl font-bold text-gray-900">My Pokédex</h1>
		<p class="mt-2 text-gray-500">
			You've collected {data.collection.length} Pokémon.
		</p>
	</header>

	{#if data.collection.length === 0}
		<div class="rounded-2xl border bg-white p-10 text-center shadow-sm">
			<h2 class="text-xl font-bold">Your collection is empty!</h2>

			<p class="mt-2 text-gray-500">Start exploring and collecting Pokémon.</p>

			<a
				href={resolve('/search')}
				class="mt-6 inline-block rounded-lg bg-red-600 px-6 py-3 text-white hover:bg-red-700"
			>
				Discover Pokémon
			</a>
		</div>
	{:else}
		<div class="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
			{#each data.collection as mon (mon.id)}
				<Pokemon {...mon.poke_data} variant="compact" />
			{/each}
		</div>
	{/if}
</section>
