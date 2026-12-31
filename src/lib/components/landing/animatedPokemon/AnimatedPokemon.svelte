<script>
	import pika from '$lib/assets/images/pika.png';
	import zard from '$lib/assets/images/zard.png';
	import dialga from '$lib/assets/images/dialga.png';
	import bulb from '$lib/assets/images/bulb.png';
	import { spring } from 'svelte/motion';
	import { onMount } from 'svelte';

	const opacity = spring(0, {
		stiffness: 0.1,
		damping: 0.25
	});

	const scale =  spring(1.8, {
		stiffness: 0.1,
		damping: 0.25
	});

	const images = [
		{ src: pika, name: 'Pikachu' },
		{ src: zard, name: 'Charizard' },
		{ src: dialga, name: 'Dialga' },
		{ src: bulb, name: 'Bulbasaur' }
	];

	onMount(() => {
		const reducedMotion = window.matchMedia(
			'(prefers-reduced-motion: reduce)'
		).matches;

		opacity.set(1, { instant: reducedMotion });
		scale.set(1, { instant: reducedMotion });
	});
</script>

<div class="grid grid-cols-4 items-center gap-2 sm:gap-6">
	{#each images as image (image.name)}
		<img
			src={image.src}
			alt={image.name}
			class="h-16 w-full object-contain drop-shadow-xl
				sm:h-28 lg:h-40"
			style:opacity={opacity.current}
			style:transform={`scale(${scale.current})`}
		/>
	{/each}
</div>