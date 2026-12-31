<div
	class="pointer-events-none absolute inset-0 overflow-hidden"
	aria-hidden="true"
>
	<div class="pokeball -right-24 -top-24"></div>
	<div class="pokeball -bottom-24 -left-24"></div>
</div>

<style>
	.pokeball {
		position: absolute;
		width: 320px;
		height: 320px;
		border: 18px solid currentColor;
		border-radius: 50%;
		color: white;
		opacity: 0.08;
	}

	.pokeball::before {
		content: '';
		position: absolute;
		top: 50%;
		width: 100%;
		height: 18px;
		background: currentColor;
		transform: translateY(-50%);
	}

	.pokeball::after {
		content: '';
		position: absolute;
		top: 50%;
		left: 50%;
		width: 90px;
		height: 90px;
		border: 18px solid currentColor;
		border-radius: 50%;
		background: #dc2626;
		transform: translate(-50%, -50%);
	}
</style>