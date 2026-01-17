<script>
	import { onMount } from 'svelte';

	/** @type {HTMLCanvasElement} */
	let canvas;

	onMount(() => {
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		/** @type {number} */
		let frame;

		const draw = () => {
			if (!canvas) return;
			const w = canvas.width;
			const h = canvas.height;

			ctx.clearRect(0, 0, w, h);
			ctx.fillStyle = '#3b82f6'; // blue-500

			const bars = 30;
			const barWidth = w / bars;

			for (let i = 0; i < bars; i++) {
				const height = Math.random() * h * 0.8;
				const x = i * barWidth;

				// Gradient bar
				const gradient = ctx.createLinearGradient(0, h, 0, h - height);
				gradient.addColorStop(0, 'rgba(59, 130, 246, 0.2)');
				gradient.addColorStop(1, 'rgba(59, 130, 246, 0.8)');

				ctx.fillStyle = gradient;
				ctx.fillRect(x, h - height, barWidth - 2, height);
			}

			frame = requestAnimationFrame(draw);
		};

		draw();

		return () => cancelAnimationFrame(frame);
	});
</script>

<div class="w-64 rounded-xl border border-white/10 p-4 glass">
	<div class="mb-2 flex items-center justify-between">
		<span class="text-[10px] font-bold tracking-widest text-white/40 uppercase">RF Spectrum</span>
		<span class="size-1.5 animate-pulse rounded-full bg-green-400"></span>
	</div>
	<canvas bind:this={canvas} width={220} height={60} class="h-[60px] w-full"></canvas>
</div>
