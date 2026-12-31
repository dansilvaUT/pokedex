<script lang="ts">
	interface Props {
		label: string;
		value: number | string;
	}

	let { label, value }: Props = $props();
</script>

<div class="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
	<p class="text-sm font-medium text-gray-500">{label}</p>
	<p class="mt-2 text-3xl font-bold text-gray-900">{value}</p>
</div>
