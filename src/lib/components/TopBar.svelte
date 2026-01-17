<script lang="ts">
	let timeLeft = $state({
		days: 4,
		hours: 12,
		minutes: 35,
		seconds: 9
	});

	$effect(() => {
		const timer = setInterval(() => {
			if (timeLeft.seconds > 0) {
				timeLeft.seconds--;
			} else {
				timeLeft.seconds = 59;
				if (timeLeft.minutes > 0) {
					timeLeft.minutes--;
				} else {
					timeLeft.minutes = 59;
					if (timeLeft.hours > 0) {
						timeLeft.hours--;
					} else {
						timeLeft.hours = 23;
						if (timeLeft.days > 0) {
							timeLeft.days--;
						}
					}
				}
			}
		}, 1000);

		return () => clearInterval(timer);
	});

	function pad(num: number) {
		return num.toString().padStart(2, '0');
	}
</script>

<div
	class="relative z-50 flex items-center justify-between border-b border-warning bg-warning/90 px-6 py-2 font-bold text-black shadow-[0_4px_20px_rgba(255,191,0,0.3)] backdrop-blur-md"
>
	<div class="flex items-center gap-3 text-sm tracking-tighter uppercase">
		<span class="material-symbols-outlined fill-1">warning</span>
		<span>Close Approach Warning: Object 2024-XB9</span>
	</div>
	<div class="flex items-center gap-6">
		<div class="flex items-center gap-2 font-mono text-xs">
			<span class="tracking-widest uppercase opacity-70">T-MINUS</span>
			<span class="text-lg tabular-nums">
				{pad(timeLeft.days)}:{pad(timeLeft.hours)}:{pad(timeLeft.minutes)}:{pad(timeLeft.seconds)}
			</span>
		</div>
		<button
			class="cursor-pointer rounded bg-black px-4 py-1 text-xs tracking-widest text-warning uppercase transition-all hover:bg-black/80"
			>Protocol Delta</button
		>
	</div>
</div>
