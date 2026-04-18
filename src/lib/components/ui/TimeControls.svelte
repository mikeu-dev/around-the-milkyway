<script>
	let isPlaying = $state(false);
	let progress = $state(45);

	function togglePlay() {
		isPlaying = !isPlaying;
	}
</script>

<div
	class="fixed bottom-8 left-1/2 z-40 flex w-[600px] -translate-x-1/2 items-center gap-6 rounded-xl border border-white/10 px-6 py-3 glass"
>
	<div class="flex items-center gap-2">
		<button class="rounded-full p-2 transition-colors hover:bg-white/10">
			<span class="material-symbols-outlined text-white/60">skip_previous</span>
		</button>
		<button
			class="rounded-full border border-primary/50 bg-primary/20 p-3 transition-all hover:bg-primary/40 active:scale-95"
			onclick={togglePlay}
		>
			<span class="material-symbols-outlined text-primary"
				>{isPlaying ? 'pause' : 'play_arrow'}</span
			>
		</button>
		<button class="rounded-full p-2 transition-colors hover:bg-white/10">
			<span class="material-symbols-outlined text-white/60">skip_next</span>
		</button>
	</div>

	<div class="group relative flex-1">
		<!-- Ruler marks -->
		<div class="absolute -top-3 right-0 left-0 flex justify-between px-1">
			{#each Array.from({ length: 11 }, (_, i) => i) as i (i)}
				<div class="h-2 w-px bg-white/20" data-index={i}></div>
			{/each}
		</div>

		<div class="h-1 overflow-hidden rounded-full bg-white/10">
			<div class="relative h-full w-[45%] bg-primary" style="width: {progress}%">
				<div
					class="absolute top-1/2 right-0 size-3 -translate-y-1/2 rounded-full bg-white opacity-0 shadow-[0_0_10px_white] transition-opacity group-hover:opacity-100"
				></div>
			</div>
		</div>

		<div
			class="mt-2 flex justify-between font-mono text-[10px] font-bold tracking-widest text-white/40 uppercase"
		>
			<span>Now</span>
			<span>+24H</span>
		</div>
	</div>

	<div class="font-mono text-xs font-bold text-primary">
		<span>14</span><span class="animate-pulse">:</span><span>22</span>:<span>09</span>
	</div>
</div>
