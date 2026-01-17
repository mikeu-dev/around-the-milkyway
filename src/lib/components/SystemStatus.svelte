<script>
	let systemLoad = $state(12);
	let activeSensors = $state(14);

	$effect(() => {
		const interval = setInterval(() => {
			// Fluctuate system load between 10% and 45%
			const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
			let newLoad = systemLoad + change;
			if (newLoad < 10) newLoad = 10;
			if (newLoad > 45) newLoad = 45;
			systemLoad = newLoad;

			// Occasionally fluctuate sensors (rarely)
			if (Math.random() > 0.95) {
				// Either 14 or 13 (simulating glitch/recalibration)
				activeSensors = Math.random() > 0.5 ? 14 : 13;
			}
		}, 2000);

		return () => clearInterval(interval);
	});
</script>

<div
	class="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-8 rounded-full border border-white/10 px-8 py-3 glass"
>
	<div class="flex flex-col items-center">
		<span class="text-[9px] tracking-tighter text-white/40 uppercase">System Load</span>
		<span class="font-mono text-sm text-primary transition-all duration-300">{systemLoad}%</span>
	</div>
	<div class="h-6 w-px bg-white/10"></div>
	<div class="flex gap-2">
		<div class="size-2 animate-pulse rounded-full bg-primary"></div>
		<div class="size-2 rounded-full bg-primary/40"></div>
		<div class="size-2 rounded-full bg-primary/40"></div>
	</div>
	<div class="h-6 w-px bg-white/10"></div>
	<div class="flex flex-col items-center">
		<span class="text-[9px] tracking-tighter text-white/40 uppercase">Active Sensors</span>
		<span class="font-mono text-sm text-primary">{activeSensors}/14</span>
	</div>
</div>
