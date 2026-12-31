<script lang="ts">
	import { Button } from 'flowbite-svelte';
	import { resolve } from '$app/paths';
	import PokedexLogo from '$lib/components/shared/pokedexLogo/PokedexLogo.svelte';
	import AnimatedPokemon from '$lib/components/landing/animatedPokemon/AnimatedPokemon.svelte';
	import AuthCard from '$lib/components/shared/authCard/AuthCard.svelte';
</script>

<div class="flex flex-col items-center gap-8">
	<PokedexLogo class="w-full max-w-sm drop-shadow-lg" />

	<p class="text-xs font-semibold uppercase tracking-widest text-red-100">Your Pokémon companion</p>

	<AuthCard>
		<h1 class="text-center text-2xl font-bold text-gray-900 sm:text-3xl">
			Catch. Collect. Explore.
		</h1>

		<p class="text-center leading-relaxed text-gray-600">
			Discover Pokémon and build your very own collection. Your next adventure starts here.
		</p>

		<div class="flex flex-col gap-3">
			<Button href={resolve('/create')} color="red" size="lg" class="w-full rounded-xl">
				Create an account
			</Button>

			<Button href={resolve('/login')} color="alternative" size="lg" class="w-full rounded-xl">
				Log in
			</Button>
		</div>
	</AuthCard>

	<AnimatedPokemon />

	<footer class="text-xs text-red-100">Made for Pokémon fans</footer>
</div>
