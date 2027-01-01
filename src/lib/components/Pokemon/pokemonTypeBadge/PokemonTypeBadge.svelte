<script lang="ts">
	let { type }: { type: string } = $props();

	const typeColors: Record<string, string> = {
		normal: 'bg-gray-200 text-gray-800',
		fire: 'bg-red-100 text-red-800',
		water: 'bg-blue-100 text-blue-800',
		electric: 'bg-yellow-100 text-yellow-800',
		grass: 'bg-green-100 text-green-800',
		ice: 'bg-cyan-100 text-cyan-800',
		fighting: 'bg-orange-100 text-orange-800',
		poison: 'bg-purple-100 text-purple-800',
		ground: 'bg-amber-200 text-amber-900',
		flying: 'bg-indigo-100 text-indigo-800',
		psychic: 'bg-pink-100 text-pink-800',
		bug: 'bg-lime-100 text-lime-800',
		rock: 'bg-stone-200 text-stone-800',
		ghost: 'bg-violet-100 text-violet-800',
		dragon: 'bg-indigo-200 text-indigo-900',
		dark: 'bg-gray-800 text-white',
		steel: 'bg-slate-200 text-slate-800',
		fairy: 'bg-pink-200 text-pink-900'
	};

	let color = $derived(typeColors[type] ?? typeColors.normal);
</script>

<span class="rounded-full px-3 py-1 text-sm font-medium capitalize {color}">
	{type}
</span>
