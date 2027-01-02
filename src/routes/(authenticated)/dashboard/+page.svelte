<script lang="ts">
	import type { PageProps } from './$types';
	import type { OwnedPokemon } from '$lib/types/types';
	import StatCard from '$lib/components/shared/statCard/StatCard.svelte';
	import ActionCard from '$lib/components/shared/actionCard/ActionCard.svelte';
	import { resolve } from '$app/paths';
	import { pokemonConstants } from '$lib/constants';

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
		<h2 class="text-2xl font-bold text-gray-900">Recently collected</h2>

		<div class="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm sm:p-12">
			<h3 class="text-lg font-semibold text-gray-900">Your adventure starts here!</h3>

			<p class="mt-2 text-sm text-gray-500">
				Start collecting Pokémon to build your personal Pokédex.
			</p>

			<a
				href={resolve('/search')}
				class="mt-6 inline-block rounded-lg bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
			>
				Discover Pokémon
			</a>
		</div>
	</section>
</section>
