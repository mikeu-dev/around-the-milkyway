<script lang="ts">
	import { gameStore } from '$lib/store.svelte';
</script>

<aside
	class="hidden h-full w-80 translate-x-0 flex-col border-l border-white/10 glass transition-all duration-500 ease-out lg:w-96 xl:flex"
>
	<div class="border-b border-white/10 p-6">
		<h3 class="flex items-center gap-2 text-lg font-bold">
			<span class="material-symbols-outlined text-primary">list_alt</span>
			Near-Earth Objects
		</h3>
		<p class="mt-1 text-xs tracking-widest text-white/40 uppercase">
			Tracking 1,248 active trajectories
		</p>
	</div>
	<div class="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
		<!-- Item 1 -->
		<div
			class="animate-[slideIn_0.5s_ease-out_0s_both] cursor-pointer rounded-xl border-l-4 border-danger bg-danger/5 p-4 glass transition-colors hover:bg-white/5"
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
			<div class="mb-2 flex items-start justify-between">
				<div>
					<h4 class="text-sm font-bold tracking-tight text-danger">2024-XB9</h4>
					<p class="font-mono text-[10px] text-white/50 uppercase">PHO CLASS V</p>
				</div>
				<span
					class="animate-pulse rounded bg-danger px-2 py-0.5 text-[9px] font-black tracking-tighter text-white uppercase"
					>Impact Risk</span
				>
			</div>
			<div class="mt-3 grid grid-cols-2 gap-y-2 font-mono text-[11px]">
				<div>
					<p class="text-[9px] text-white/30 uppercase">Diameter</p>
					<p class="text-white/90">340m</p>
				</div>
				<div>
					<p class="text-[9px] text-white/30 uppercase">Velocity</p>
					<p class="text-white/90">24.5 km/s</p>
				</div>
				<div>
					<p class="text-[9px] text-white/30 uppercase">Distance</p>
					<p class="font-bold text-warning">0.024 AU</p>
				</div>
				<div>
					<p class="text-[9px] text-white/30 uppercase">Probability</p>
					<p class="font-bold text-danger">0.08%</p>
				</div>
			</div>
		</div>

		<!-- Item 2 -->
		<div
			class="animate-[slideIn_0.5s_ease-out_0.1s_both] cursor-pointer rounded-xl border-l-4 border-primary/40 p-4 glass transition-colors hover:bg-white/5"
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
			<div class="mb-2 flex items-start justify-between">
				<div>
					<h4 class="text-sm font-bold tracking-tight text-white">OBJ-442</h4>
					<p class="font-mono text-[10px] text-white/50 uppercase">Asteroid-M</p>
				</div>
				<span class="rounded bg-primary/20 px-2 py-0.5 text-[9px] font-bold text-primary uppercase"
					>Stable</span
				>
			</div>
			<div class="mt-3 grid grid-cols-2 gap-y-2 font-mono text-[11px]">
				<div>
					<p class="text-[9px] text-white/30 uppercase">Diameter</p>
					<p class="text-white/90">1.2km</p>
				</div>
				<div>
					<p class="text-[9px] text-white/30 uppercase">Velocity</p>
					<p class="text-white/90">12.1 km/s</p>
				</div>
			</div>
		</div>

		<!-- Item 3 -->
		<div
			class="animate-[slideIn_0.5s_ease-out_0.2s_both] cursor-pointer rounded-xl border-l-4 border-primary/40 p-4 opacity-80 glass transition-colors hover:bg-white/5"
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
			<div class="mb-2 flex items-start justify-between">
				<div>
					<h4 class="text-sm font-bold tracking-tight text-white">NEO-901</h4>
					<p class="font-mono text-[10px] text-white/50 uppercase">Apollo Class</p>
				</div>
				<span class="rounded bg-white/10 px-2 py-0.5 text-[9px] font-bold text-white/60 uppercase"
					>Safe</span
				>
			</div>
			<div class="mt-3 grid grid-cols-2 gap-y-2 font-mono text-[11px]">
				<div>
					<p class="text-[9px] text-white/30 uppercase">Diameter</p>
					<p class="text-white/90">45m</p>
				</div>
				<div>
					<p class="text-[9px] text-white/30 uppercase">Velocity</p>
					<p class="text-white/90">18.7 km/s</p>
				</div>
			</div>
		</div>
	</div>
	<div class="border-t border-white/10 bg-black/40 p-6">
		<div class="mb-4 flex items-center justify-between text-xs">
			<span class="tracking-widest text-white/40 uppercase">Network Status</span>
			<span class="flex items-center gap-1 text-emerald-400"
				><span class="size-1.5 rounded-full bg-emerald-400"></span> NOMINAL</span
			>
		</div>
		<button
			class="w-full cursor-pointer rounded-lg border border-primary/40 bg-primary/20 py-3 text-xs font-bold tracking-widest text-primary uppercase transition-all hover:bg-primary/30 hover:shadow-[0_0_15px_rgba(55,19,236,0.3)]"
		>
			Generate Report
		</button>
	</div>
</aside>
