<script>
	import logo from '$lib/assets/images/copy.png';

	let { class: className = '' } = $props();
</script>

<img
	src={logo}
	alt="PokéDex"
	class="object-contain {className}"
/>