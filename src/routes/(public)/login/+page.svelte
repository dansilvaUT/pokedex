<script lang="ts">
	import { Input, Label, Button } from 'flowbite-svelte';
	import { loginUser } from '$lib/api/users';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { setUser } from '$lib/stores/user';
	import AuthCard from '$lib/components/shared/authCard/AuthCard.svelte';
	import PokedexLogo from '$lib/components/shared/pokedexLogo/PokedexLogo.svelte';

	let user = $state({
		username: '',
		password: ''
	});

	let isSubmitting = $state(false);
	let errorMessage = $state('');

	const submitData = async (e: SubmitEvent) => {
		e.preventDefault();

		if (isSubmitting) return;

		isSubmitting = true;
		errorMessage = '';

		try {
			const response = await loginUser(user);

			if (response?.status === 200) {
				setUser(response.data);
				await goto(resolve('/dashboard'));
			} else {
				errorMessage = 'Unable to log in. Please try again.';
			}
		} catch {
			errorMessage = 'Something went wrong. Please try again.';
		} finally {
			isSubmitting = false;
		}
	};
</script>

<div class="flex flex-col items-center gap-8">
	<PokedexLogo class="w-full max-w-sm drop-shadow-lg" />

	<AuthCard>
		<h1 class="text-center text-3xl font-bold text-gray-900">Welcome back!</h1>

		<p class="text-center text-gray-600">Log in to continue your Pokémon adventure.</p>

		<form onsubmit={submitData} class="space-y-5">
			<div>
				<Label for="username" class="mb-2">Username</Label>
				<Input
					id="username"
					type="text"
					bind:value={user.username}
					autocomplete="username"
					placeholder="Username"
					required
				/>
			</div>

			<div>
				<Label for="password" class="mb-2">Password</Label>
				<Input
					id="password"
					type="password"
					bind:value={user.password}
					autocomplete="current-password"
					placeholder="••••••••"
					required
				/>
			</div>

			{#if errorMessage}
				<p role="alert" class="text-sm text-red-600">
					{errorMessage}
				</p>
			{/if}

			<Button type="submit" color="red" class="w-full rounded-xl" disabled={isSubmitting}>
				{isSubmitting ? 'Logging in...' : 'Log in'}
			</Button>
		</form>

		<p class="text-center text-sm text-gray-600">
			Don't have an account?
			<a href={resolve('/create')} class="font-semibold text-red-600"> Create one </a>
		</p>
	</AuthCard>
</div>
