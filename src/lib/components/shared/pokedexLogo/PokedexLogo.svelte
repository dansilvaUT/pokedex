<script>
	import logo from '$lib/assets/images/copy.png';
	import { resolve } from '$app/paths';

	let { class: className = '' } = $props();
</script>

<a href={resolve('/')}>
	<img src={logo} alt="PokéDex" class="object-contain {className}" />
</a>
