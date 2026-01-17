<script lang="ts">
	import { gameStore } from '$lib/store.svelte';
</script>

<div class="relative flex aspect-square w-full max-w-[800px] items-center justify-center">
	<div class="absolute inset-0 radar-circle opacity-100"></div>
	<div class="absolute inset-[15%] radar-circle opacity-60"></div>
	<div class="absolute inset-[30%] radar-circle opacity-40"></div>
	<div class="absolute inset-[45%] radar-circle opacity-20"></div>

	<!-- SVG Orbits -->
	<svg class="pointer-events-none absolute inset-0 size-full opacity-30">
		<!-- Orbit for OBJ-442 (Top Left approx) -->
		<ellipse
			cx="50%"
			cy="50%"
			rx="35%"
			ry="25%"
			fill="none"
			stroke="#ffbf00"
			stroke-width="1.5"
			stroke-dasharray="4 4"
			transform="rotate(-30 400 400)"
		/>

		<!-- Orbit for 2024-XB9 (Bottom Right approx) -->
		<ellipse
			cx="50%"
			cy="50%"
			rx="40%"
			ry="30%"
			fill="none"
			stroke="#ef4444"
			stroke-width="1.5"
			stroke-dasharray="2 8"
			class="animate-[spin_60s_linear_infinite]"
		/>

		<!-- Orbit for NEO-901 (Bottom Left approx) -->
		<ellipse
			cx="50%"
			cy="50%"
			rx="28%"
			ry="22%"
			fill="none"
			stroke="#60a5fa"
			stroke-width="1.5"
			stroke-dasharray="6 2"
			transform="rotate(45 400 400)"
		/>

		<!-- Orbit for AST-112 (Top Right approx) -->
		<ellipse
			cx="50%"
			cy="50%"
			rx="45%"
			ry="35%"
			fill="none"
			stroke="white"
			stroke-width="0.5"
			stroke-dasharray="2 10"
			transform="rotate(-15 400 400)"
		/>
	</svg>

	<div class="absolute h-full w-px bg-white/5"></div>
	<div class="absolute h-px w-full bg-white/5"></div>

	<!-- Earth Center -->
	<div
		class="relative z-10 flex size-16 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-blue-500 shadow-[0_0_40px_rgba(59,130,246,0.5)]"
	>
		<img
			alt="Earth center"
			class="size-full object-cover opacity-80"
			src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfai0WIXt-Jv0biC4cSnjhDz8v41CqJJcM72YZ8vzWIhfJJc9t8dfY_NJZP2AAvfMapQwxgppCztL45xyJaE0eCoivlVYUuCyTriPohcyIEbkUVzwPnL3dkRDsTQ9Hg0PM66lYpYn52vMMg3gn8Niza4oZ5C0jpmfC4Cjp-2PkElF7UBNspQN8grYoQv7oCC8XObJBae8TRR1asEHu66GdezsjRqhU8H96M_6O9LFf5BxDMmgOchhEk-Bq1QxeLaAAn62akiUwJzU"
		/>
		<div class="absolute inset-0 bg-blue-600/20 mix-blend-overlay"></div>
	</div>

	<!-- Objects -->
	<div
		class="group absolute top-[20%] left-[30%] z-20 flex cursor-pointer flex-col items-center transition-transform hover:scale-125"
		onclick={() =>
			gameStore.select({
				name: 'OBJ-442',
				type: 'Asteroid-M',
				velocity: '12.1 km/s',
				diameter: '1.2km'
			})}
		onkeydown={(e) =>
			e.key === 'Enter' &&
			gameStore.select({
				name: 'OBJ-442',
				type: 'Asteroid-M',
				velocity: '12.1 km/s',
				diameter: '1.2km'
			})}
		role="button"
		tabindex="0"
	>
		<div
			class="size-2 rounded-full bg-warning shadow-[0_0_10px_#ffbf00] transition-shadow duration-300 group-hover:shadow-[0_0_20px_#ffbf00]"
		></div>
		<span
			class="mt-1 font-mono text-[10px] text-warning/80 transition-colors group-hover:text-warning"
			>OBJ-442</span
		>
	</div>
	<div
		class="group absolute right-[25%] bottom-[35%] z-20 flex cursor-pointer flex-col items-center transition-transform hover:scale-125"
		onclick={() =>
			gameStore.select({
				name: '2024-XB9',
				type: 'PHO CLASS V',
				velocity: '24.5 km/s',
				diameter: '340m',
				distance: '0.024 AU'
			})}
		onkeydown={(e) =>
			e.key === 'Enter' &&
			gameStore.select({
				name: '2024-XB9',
				type: 'PHO CLASS V',
				velocity: '24.5 km/s',
				diameter: '340m',
				distance: '0.024 AU'
			})}
		role="button"
		tabindex="0"
	>
		<div
			class="size-3 pulsing-red rounded-full bg-danger shadow-[0_0_15px_#ef4444] transition-shadow duration-300 group-hover:shadow-[0_0_30px_#ef4444]"
		></div>
		<span
			class="mt-1 font-mono text-[10px] font-bold text-danger transition-colors group-hover:text-red-400"
			>2024-XB9</span
		>
	</div>
	<div
		class="group absolute top-[60%] left-[15%] z-20 flex cursor-pointer flex-col items-center transition-transform hover:scale-125"
		onclick={() =>
			gameStore.select({
				name: 'NEO-901',
				type: 'Apollo Class',
				velocity: '18.7 km/s',
				diameter: '45m'
			})}
		onkeydown={(e) =>
			e.key === 'Enter' &&
			gameStore.select({
				name: 'NEO-901',
				type: 'Apollo Class',
				velocity: '18.7 km/s',
				diameter: '45m'
			})}
		role="button"
		tabindex="0"
	>
		<div
			class="size-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)] transition-shadow duration-300 group-hover:shadow-[0_0_16px_rgba(96,165,250,1)]"
		></div>
		<span
			class="mt-1 font-mono text-[10px] text-blue-400/80 transition-colors group-hover:text-blue-300"
			>NEO-901</span
		>
	</div>
	<div
		class="group absolute top-[10%] right-[40%] z-20 flex cursor-pointer flex-col items-center transition-transform hover:scale-125"
		onclick={() =>
			gameStore.select({
				name: 'AST-112',
				type: 'Unknown',
				velocity: '8.4 km/s',
				diameter: '120m'
			})}
		onkeydown={(e) =>
			e.key === 'Enter' &&
			gameStore.select({
				name: 'AST-112',
				type: 'Unknown',
				velocity: '8.4 km/s',
				diameter: '120m'
			})}
		role="button"
		tabindex="0"
	>
		<div
			class="size-2 rounded-full bg-white/60 transition-all group-hover:bg-white group-hover:shadow-[0_0_10px_white]"
		></div>
		<span class="mt-1 font-mono text-[10px] text-white/40 transition-colors group-hover:text-white"
			>AST-112</span
		>
	</div>

	<!-- Radar Sweep -->
	<div
		class="absolute inset-0 rotate-[45deg] animate-[spin_4s_linear_infinite] rounded-full border-t-2 border-primary/40"
	></div>
</div>

<div class="absolute bottom-10 left-10 flex gap-4">
	<div class="rounded-lg border-l-2 border-primary px-4 py-2 font-mono text-xs glass">
		<p class="mb-1 text-white/40 uppercase">Scale</p>
		<p>1 AU : 50,000 KM</p>
	</div>
	<div class="rounded-lg border-l-2 border-primary px-4 py-2 font-mono text-xs glass">
		<p class="mb-1 text-white/40 uppercase">Sensitivity</p>
		<p>98.4% ULTRA</p>
	</div>
</div>
