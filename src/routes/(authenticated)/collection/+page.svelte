<script lang="ts">
	import type { PageProps } from './$types';
	import Pokemon from '$lib/components/pokemon/Pokemon.svelte';
	import { resolve } from '$app/paths';
	import { deletePokemon } from '$lib/api/pokemon';
	import { invalidate } from '$app/navigation';
	import { Button, Input, Select } from 'flowbite-svelte';
	import type { OwnedPokemon } from '$lib/types/types';

	let deletingId = $state<number | null>(null);
	let errorMessage = $state('');
	let sortBy = $state('recent');
	let searchTerm = $state('');
	let selectedType = $state('all');

	const handleDeletePokemon = async (id: number) => {
		if (deletingId !== null) return;

		deletingId = id;
		errorMessage = '';

		try {
			await deletePokemon(id);
			await invalidate('app:collection');
		} catch (error) {
			console.error(error);
			errorMessage = 'Unable to remove Pokémon.';
		} finally {
			deletingId = null;
		}
	};

	let { data }: PageProps = $props();

	let filteredCollection = $derived(
		data.collection.filter((mon: OwnedPokemon) => {
			const matchesName = mon.poke_data.name
				.toLowerCase()
				.includes(searchTerm.toLowerCase().trim());

			const matchesType =
				selectedType === 'all' ||
				mon.poke_data.types.some(({ type }) => type.name === selectedType);

			return matchesName && matchesType;
		})
	);

	let sortedCollection = $derived.by(() => {
		return [...filteredCollection].sort((a, b) => {
			switch (sortBy) {
				case 'name':
					return a.poke_data.name.localeCompare(b.poke_data.name);

				case 'number':
					return a.poke_data.id - b.poke_data.id;

				default:
					return b.id - a.id;
			}
		});
	});

	let availableTypes = $derived(
		[
			...new Set<string>(
				data.collection.flatMap((mon: OwnedPokemon) =>
					mon.poke_data.types.map(({ type }) => type.name)
				)
			)
		].sort()
	);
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
	<div class="grid gap-3 sm:grid-cols-3">
		<Input
			bind:value={searchTerm}
			placeholder="Search your collection..."
			aria-label="Search your collection"
		/>

		<Select bind:value={selectedType} aria-label="Filter by Pokémon type">
			<option value="all">All types</option>

			{#each availableTypes as type (type)}
				<option value={type} class="capitalize">{type}</option>
			{/each}
		</Select>
		<Select bind:value={sortBy} aria-label="Sort collection">
			<option value="recent">Recently added</option>
			<option value="name">Name (A–Z)</option>
			<option value="number">Pokédex number</option>
		</Select>
	</div>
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
		{#if errorMessage}
			<p role="alert" class="rounded-lg bg-red-50 p-4 text-red-700">
				{errorMessage}
			</p>
		{/if}
		<div class="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
			{#each sortedCollection as mon (mon.id)}
				<div class="flex flex-col gap-2">
					<Pokemon {...mon.poke_data} variant="compact" />

					<Button
						color="red"
						outline
						onclick={() => handleDeletePokemon(mon.id)}
						disabled={deletingId !== null}
					>
						{deletingId === mon.id ? 'Removing...' : 'Remove'}
					</Button>
				</div>
			{:else}
				<p class="col-span-full text-center text-gray-500">No matching Pokémon found.</p>
			{/each}
		</div>
	{/if}
</section>
