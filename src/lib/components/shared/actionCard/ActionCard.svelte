<script lang="ts">
	import { resolve } from '$app/paths';

	interface Props {
		title: string;
		description: string;
		href: '/search' | '/collection';
	}

	let { title, description, href }: Props = $props();
</script>

<a
	href={resolve(href)}
	class="block rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:border-red-500 hover:shadow-md"
>
	<h3 class="text-xl font-bold text-gray-900">{title}</h3>
	<p class="mt-2 text-sm text-gray-500">{description}</p>
	<span class="mt-4 inline-block font-semibold text-red-600"> Get started → </span>
</a>
