<script lang="ts">
	import type { PokemonData } from '$lib/types/types';
	import PokemonTypeBadge from './pokemonTypeBadge/PokemonTypeBadge.svelte';

	interface Props extends PokemonData {
		variant?: 'detailed' | 'compact';
	}

	let {
		id,
		name,
		images,
		abilities,
		types,
		height,
		weight,
		variant = 'detailed'
	}: Props = $props();

	let artwork = $derived(images.other?.['official-artwork']?.front_default ?? images.front_default);
</script>

<article
	class={[
		'mx-auto w-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm',
		variant === 'detailed' && 'max-w-2xl'
	]}
>
	<div class={['grid gap-4 p-6', variant === 'detailed' && 'sm:grid-cols-2']}>
		<div class="flex items-center justify-center rounded-xl bg-gray-100 p-4">
			{#if artwork}
				<img
					src={artwork}
					alt={name}
					class={['w-full object-contain', variant === 'detailed' ? 'h-56' : 'h-32']}
				/>
			{:else}
				<p class="text-gray-500">No image available</p>
			{/if}
		</div>

		<div class="space-y-4">
			<div>
				<p class="text-sm font-medium text-gray-500">
					#{String(id).padStart(4, '0')}
				</p>

				<h2
					class={[
						'font-bold capitalize text-gray-900',
						variant === 'detailed' ? 'text-3xl' : 'text-xl'
					]}
				>
					{name}
				</h2>
			</div>

			<div class="flex flex-wrap gap-2">
				{#each types as { type } (type.name)}
					<PokemonTypeBadge type={type.name} />
				{/each}
			</div>

			{#if variant === 'detailed'}
				<div class="grid grid-cols-2 gap-4">
					<div>
						<p class="text-sm text-gray-500">Height</p>
						<p class="font-semibold">{height / 10} m</p>
					</div>

					<div>
						<p class="text-sm text-gray-500">Weight</p>
						<p class="font-semibold">{weight / 10} kg</p>
					</div>
				</div>

				<div>
					<h3 class="font-semibold">Abilities</h3>

					<ul class="mt-2 flex flex-wrap gap-2">
						{#each abilities as { ability } (ability.name)}
							<li class="rounded-lg bg-gray-100 px-3 py-1 text-sm capitalize">
								{ability.name.replaceAll('-', ' ')}
							</li>
						{/each}
					</ul>
				</div>
			{/if}
		</div>
	</div>
</article>
