<script>
	import { Button } from 'flowbite-svelte';
	import PokedexLogo from '$lib/components/shared/pokedexLogo/PokedexLogo.svelte';
	import AnimatedPokemon from '$lib/components/landing/animatedPokemon/AnimatedPokemon.svelte';
</script>

<div class="flex flex-col items-center gap-8">
	<PokedexLogo class="w-full max-w-sm drop-shadow-lg" />

	<p class="text-xs font-semibold uppercase tracking-widest text-red-100">
		Your Pokémon companion
	</p>

	<section class="w-full max-w-lg space-y-6 rounded-3xl bg-white p-6 text-center shadow-xl sm:p-8">
		<h1 class="text-2xl font-bold text-gray-900 sm:text-3xl">
			Catch. Collect. Explore.
		</h1>

		<p class="leading-relaxed text-gray-600">
			Discover Pokémon and build your very own collection.
			Your next adventure starts here.
		</p>

		<div class="flex flex-col gap-3">
			<Button href="/create" color="red" size="lg" class="w-full rounded-xl">
				Create an account
			</Button>

			<Button href="/login" color="alternative" size="lg" class="w-full rounded-xl">
				Log in
			</Button>
		</div>
	</section>

	<AnimatedPokemon />

	<footer class="text-xs text-red-100">
		Made for Pokémon fans
	</footer>
</div>