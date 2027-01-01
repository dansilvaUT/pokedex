<script lang="ts">
	import { Input, Button } from 'flowbite-svelte';
	import getPokemon from '$lib/api/pokemon/index';
	import Pokemon from '$lib/components/pokemon/Pokemon.svelte';
	import type { PokemonData } from '$lib/types/types';

	let pokemon = $state('');
	let pokemonData = $state<PokemonData | null>(null);
	let isSearching = $state(false);
	let errorMessage = $state('');

	const fetchPokemon = async (event: SubmitEvent) => {
		event.preventDefault();

		if (isSearching || !pokemon.trim()) return;

		isSearching = true;
		errorMessage = '';
		pokemonData = null;

		try {
			const data = await getPokemon(pokemon.trim().toLowerCase());

			pokemonData = {
				id: data.id,
				name: data.name,
				images: data.sprites,
				abilities: data.abilities,
				height: data.height,
				weight: data.weight,
				moves: data.moves,
				types: data.types
			};
		} catch (error) {
			console.error(error);
			errorMessage = 'Unable to find Pokémon. Please try again.';
		} finally {
			isSearching = false;
		}
	};
</script>

<svelte:head>
	<title>Discover Pokémon | Pokédex</title>
</svelte:head>

<section class="space-y-6">
	<header>
		<h1 class="text-3xl font-bold text-gray-900">Discover Pokémon</h1>
		<p class="mt-2 text-gray-500">Search for Pokémon by name or Pokédex number.</p>
	</header>

	<form
		onsubmit={fetchPokemon}
		class="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:flex-row"
	>
		<Input
			bind:value={pokemon}
			placeholder="e.g. Pikachu or 25"
			aria-label="Pokémon name or number"
			size="lg"
			required
		/>

		<Button type="submit" color="red" disabled={isSearching || !pokemon.trim()}>
			{isSearching ? 'Searching...' : 'Search'}
		</Button>
	</form>

	{#if errorMessage}
		<p role="alert" class="rounded-lg bg-red-50 p-4 text-red-700">
			{errorMessage}
		</p>
	{/if}

	{#if pokemonData}
		<Pokemon {...pokemonData} />
	{/if}
</section>
