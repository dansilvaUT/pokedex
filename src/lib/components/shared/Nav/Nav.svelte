<script lang="ts">
	import { Navbar, NavBrand, NavLi, NavUl, NavHamburger } from 'flowbite-svelte';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import PokedexLogo from '$lib/components/shared/pokedexLogo/PokedexLogo.svelte';
	import { goto } from '$app/navigation';
	import { logoutUser } from '$lib/api/users';

	let isLoggingOut = $state(false);

	const handleLogout = async () => {
		if (isLoggingOut) return;

		isLoggingOut = true;

		try {
			await logoutUser();
			await goto(resolve('/'), {
				invalidateAll: true,
				replaceState: true
			});
		} catch (error) {
			console.error('Unable to log out:', error);
		} finally {
			isLoggingOut = false;
		}
	};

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
		<li>
			<button
				type="button"
				onclick={handleLogout}
				disabled={isLoggingOut}
				class="rounded-lg px-4 py-2 text-white hover:bg-red-700"
			>
				{isLoggingOut ? 'Logging out...' : 'Logout'}
			</button>
		</li>
	</NavUl>
</Navbar>
