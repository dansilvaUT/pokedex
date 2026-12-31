<script lang="ts">
	import { Navbar, NavBrand, NavLi, NavUl, NavHamburger } from 'flowbite-svelte';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import PokedexLogo from '$lib/components/shared/pokedexLogo/PokedexLogo.svelte';

	const links = [
		{ label: 'Dashboard', href: '/dashboard' },
		{ label: 'Search', href: '/search' },
		{ label: 'My Pokédex', href: '/collection' }
	] as const;
</script>

<Navbar class="sticky top-0 z-20 w-full bg-red-600 px-4 py-4 shadow-md">
	<NavBrand href={resolve('/dashboard')}>
		<PokedexLogo class="h-12 w-auto" />
	</NavBrand>

	<NavHamburger class="text-white" />

	<NavUl class="border-none bg-transparent" activeUrl={page.url.pathname}>
		{#each links as link (link.href)}
			<NavLi
				href={resolve(link.href)}
				activeClass="rounded-lg bg-red-800 text-white"
				nonActiveClass="rounded-lg text-white hover:bg-red-700"
			>
				{link.label}
			</NavLi>
		{/each}
	</NavUl>
</Navbar>
