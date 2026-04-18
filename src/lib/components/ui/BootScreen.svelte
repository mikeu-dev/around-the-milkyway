<script>
	import { onMount } from 'svelte';
	import { fade } from 'svelte/transition';

	let visible = $state(true);
	/** @type {string[]} */
	let lines = $state([]);
	let progress = $state(0);

	const bootText = [
		'INITIALIZING ATMOS V1.0.4...',
		'CHECKING MEMORY INTEGRITY... OK',
		'LOADING KERNEL MODULES... OK',
		'CONNECTING TO DEEP SPACE NETWORK... ESTABLISHED',
		'CALIBRATING SENSORS... DONE',
		'SYNCING ORBITAL DATA... COMPLETE',
		'RENDERING ENGINE... ONLINE',
		'SYSTEM READY.'
	];

	onMount(() => {
		let i = 0;
		const interval = setInterval(() => {
			if (i < bootText.length) {
				lines = [...lines, bootText[i]];
				progress = Math.min(100, Math.floor(((i + 1) / bootText.length) * 100));
				i++;
			} else {
				clearInterval(interval);
				setTimeout(() => {
					visible = false;
				}, 800);
			}
		}, 300);

		return () => clearInterval(interval);
	});
</script>

{#if visible}
	<div
		class="fixed inset-0 z-999 flex flex-col items-center justify-center bg-black font-mono text-primary"
		out:fade={{ duration: 1000 }}
	>
		<div class="w-96 space-y-4">
			<h1 class="animate-pulse text-center text-4xl font-bold tracking-widest">ATMOS</h1>

			<div class="h-1 w-full overflow-hidden rounded-full bg-white/10">
				<div class="h-full bg-primary transition-all duration-300" style="width: {progress}%"></div>
			</div>

			<div
				class="h-32 space-y-1 overflow-hidden rounded border border-white/10 bg-white/5 p-4 text-xs text-white/60"
			>
				{#each lines as line (line)}
					<div>> {line}</div>
				{/each}
			</div>

			<div class="text-center text-xs text-white/40">
				SECURE CONNECTION ESTABLISHED<br />
				UNAUTHORIZED ACCESS IS PROHIBITED
			</div>
		</div>
	</div>
{/if}
