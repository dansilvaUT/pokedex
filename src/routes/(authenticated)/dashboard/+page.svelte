<script lang="ts">
	import type { PageProps } from './$types';
	import type { OwnedPokemon } from '$lib/types/types';
	import StatCard from '$lib/components/shared/statCard/StatCard.svelte';
	import ActionCard from '$lib/components/shared/actionCard/ActionCard.svelte';
	import { resolve } from '$app/paths';
	import { pokemonConstants } from '$lib/constants';
	import Pokemon from '$lib/components/pokemon/Pokemon.svelte';

	let { data }: PageProps = $props();

	let uniqueTypes = $derived(
		new Set(
			data.collection.flatMap((mon: OwnedPokemon) =>
				mon.poke_data.types.map(({ type }) => type.name)
			)
		).size
	);

	let collectionProgress = $derived(
		((data.collection.length / pokemonConstants.TOTAL_POKEMON) * 100).toFixed(2)
	);

	let recentPokemon = $derived(data.collection.slice(0, 5));
</script>

<svelte:head>
	<title>Dashboard | Pokédex</title>
</svelte:head>

<section class="space-y-8">
	<header
		class="rounded-2xl bg-gradient-to-r from-red-600 to-red-800 p-6 text-white shadow-md sm:p-8"
	>
		<p class="mb-2 text-sm font-medium text-red-100">TRAINER DASHBOARD</p>

		<h1 class="text-3xl font-bold sm:text-4xl">
			Welcome back, {data.user.username}!
		</h1>

		<p class="mt-2 text-red-100">
			Your Pokémon adventure continues. Discover, collect, and explore.
		</p>
	</header>
	<div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
		<StatCard label="Pokémon collected" value={data.collection.length} />
		<StatCard label="Unique types" value={uniqueTypes} />
		<StatCard label="Collection progress" value={`${collectionProgress}%`} />
	</div>
	<section class="space-y-4">
		<h2 class="text-2xl font-bold text-gray-900">Quick actions</h2>

		<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
			<ActionCard
				title="Discover Pokémon"
				description="Search for Pokémon and expand your collection."
				href="/search"
			/>

			<ActionCard
				title="My Pokédex"
				description="View and manage your personal collection."
				href="/collection"
			/>
		</div>
	</section>
	<section class="space-y-4">
		<div class="flex items-center justify-between">
			<h2 class="text-xl font-bold text-gray-900">Recently Collected</h2>

			<a href={resolve('/collection')} class="text-sm font-medium text-red-600 hover:underline">
				View all
			</a>
		</div>

		{#if recentPokemon.length > 0}
			<div class="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
				{#each recentPokemon as mon (mon.id)}
					<Pokemon {...mon.poke_data} variant="compact" />
				{/each}
			</div>
		{:else}
			<div class="rounded-2xl border bg-white p-8 text-center shadow-sm">
				<h3 class="text-lg font-bold">Your adventure starts here!</h3>

				<p class="mt-2 text-gray-500">Start collecting Pokémon to build your personal Pokédex.</p>

				<a
					href={resolve('/search')}
					class="mt-4 inline-block rounded-lg bg-red-600 px-6 py-3 text-white hover:bg-red-700"
				>
					Discover Pokémon
				</a>
			</div>
		{/if}
	</section>
</section>
