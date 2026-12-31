<script lang="ts">
	import { Input, Label, Button } from 'flowbite-svelte';
	import { registerUser } from '$lib/api/users';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import AuthCard from '$lib/components/shared/authCard/AuthCard.svelte';
	import PokedexLogo from '$lib/components/shared/pokedexLogo/PokedexLogo.svelte';

	let user = $state({
		username: '',
		email: '',
		password: '',
		confirm_password: ''
	});

	let isSubmitting = $state(false);
	let errorMessage = $state('');

	const submitData = async (e: SubmitEvent) => {
		e.preventDefault();
		errorMessage = '';

		if (user.password !== user.confirm_password) {
			errorMessage = 'Passwords do not match.';
			return;
		}

		isSubmitting = true;

		try {
			const response = await registerUser({
				username: user.username.trim(),
				email: user.email.trim(),
				password: user.password
			});

			if (response?.status === 201) {
				await goto(resolve('/login'));
			} else {
				errorMessage = 'Unable to create account. Please try again.';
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
		<h1 class="text-center text-3xl font-bold text-gray-900">
			Create your account
		</h1>

		<p class="text-center text-gray-600">
			Start your Pokémon adventure today.
		</p>

		<form onsubmit={submitData} class="space-y-5">
			<div>
				<Label for="username" class="mb-2">Username</Label>
				<Input
					id="username"
					bind:value={user.username}
					autocomplete="username"
					placeholder="Username"
					required
				/>
			</div>

			<div>
				<Label for="email" class="mb-2">Email address</Label>
				<Input
					id="email"
					type="email"
					bind:value={user.email}
					autocomplete="email"
					placeholder="you@example.com"
					required
				/>
			</div>

			<div>
				<Label for="password" class="mb-2">Password</Label>
				<Input
					id="password"
					type="password"
					bind:value={user.password}
					autocomplete="new-password"
					required
				/>
			</div>

			<div>
				<Label for="confirm_password" class="mb-2">
					Confirm password
				</Label>
				<Input
					id="confirm_password"
					type="password"
					bind:value={user.confirm_password}
					autocomplete="new-password"
					required
				/>
			</div>

			{#if errorMessage}
				<p role="alert" class="text-sm text-red-600">
					{errorMessage}
				</p>
			{/if}

			<Button
				type="submit"
				color="red"
				class="w-full rounded-xl"
				disabled={isSubmitting}
			>
				{isSubmitting ? 'Creating account...' : 'Create account'}
			</Button>
		</form>

		<p class="text-center text-sm text-gray-600">
			Already have an account?
			<a href={resolve('/login')} class="font-semibold text-red-600">
				Log in
			</a>
		</p>
	</AuthCard>
</div>