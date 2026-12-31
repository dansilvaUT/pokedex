<script>

	import PokedexLogo from '$lib/components/shared/pokedexLogo/PokedexLogo.svelte';
	import AnimatedPokemon from '$lib/components/landing/animatedPokemon/AnimatedPokemon.svelte';
</script>

<div class="mt-8 flex flex-col items-center justify-center p-6 sm:ring-4 sm:ring-slate-200">
	<PokedexLogo class="p-2" />

	<p class="my-3 text-xl text-white mobile-only:my-5 mobile-only:text-center">
		Welcome to PokeDex. Search your mons by name. Add or remove
		them from your collection.
	</p>

	<p class="text-white">
		<a href="/login">Login</a> or
		<a href="/create">Create an account.</a>
	</p>
</div>

<div class="mb-2.5 mt-6 flex justify-center">
	<AnimatedPokemon />
</div>