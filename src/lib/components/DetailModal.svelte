<script lang="ts">
	import { gameStore } from '$lib/store.svelte';
	import { fade, fly } from 'svelte/transition';

	function close() {
		gameStore.clear();
	}
</script>

{#if gameStore.selectedObject}
	{@const selected = gameStore.selectedObject}
	<div
		class="fixed inset-0 z-100 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
		transition:fade={{ duration: 200 }}
		onclick={close}
		onkeydown={(e) => e.key === 'Escape' && close()}
		role="button"
		tabindex="0"
	>
		<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
		<div
			class="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/20 shadow-2xl glass"
			transition:fly={{ y: 20, duration: 300 }}
			onclick={(e) => e.stopPropagation()}
			onkeydown={(e) => e.stopPropagation()}
			role="document"
		>
			<!-- Header -->
			<div class="flex items-start justify-between border-b border-white/10 bg-white/5 px-8 py-6">
				<div>
					<h2 class="mb-2 text-3xl font-bold tracking-tight text-white">
						{selected.name}
					</h2>
					<div class="flex items-center gap-3">
						<span
							class="rounded border border-primary/20 bg-primary/20 px-2 py-0.5 text-xs font-bold tracking-wider text-primary uppercase"
						>
							{selected.type}
						</span>
						<span class="font-mono text-sm tracking-widest text-white/40 uppercase">
							ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}
						</span>
					</div>
				</div>
				<button
					class="rounded-full p-2 text-white/40 transition-colors hover:bg-white/10 hover:text-white"
					onclick={close}
				>
					<span class="material-symbols-outlined">close</span>
				</button>
			</div>

			<!-- Content -->
			<div class="grid grid-cols-1 gap-8 p-8 md:grid-cols-2">
				<!-- Data Column -->
				<div class="space-y-6">
					<div>
						<h4
							class="mb-2 border-b border-white/10 pb-1 text-xs tracking-widest text-white/40 uppercase"
						>
							Telemetry
						</h4>
						<div class="grid grid-cols-2 gap-4 font-mono text-sm">
							<div>
								<p class="text-[10px] text-white/30 uppercase">Velocity</p>
								<p class="text-white">{selected.velocity}</p>
							</div>
							<div>
								<p class="text-[10px] text-white/30 uppercase">Distance</p>
								<p class="font-bold text-warning">
									{selected.distance || 'Calculating...'}
								</p>
							</div>
							<div>
								<p class="text-[10px] text-white/30 uppercase">Diameter</p>
								<p class="text-white">{selected.diameter}</p>
							</div>
							<div>
								<p class="text-[10px] text-white/30 uppercase">Mass</p>
								<p class="text-white">{(Math.random() * 100).toFixed(2)} × 10¹² kg</p>
							</div>
						</div>
					</div>

					<div>
						<h4
							class="mb-2 border-b border-white/10 pb-1 text-xs tracking-widest text-white/40 uppercase"
						>
							Composition
						</h4>
						<div class="flex gap-2">
							<span
								class="rounded border border-white/10 bg-white/5 px-2 py-1 text-[10px] text-white/70"
								>Iron (Fe)</span
							>
							<span
								class="rounded border border-white/10 bg-white/5 px-2 py-1 text-[10px] text-white/70"
								>Nickel (Ni)</span
							>
							<span
								class="rounded border border-white/10 bg-white/5 px-2 py-1 text-[10px] text-white/70"
								>Silicates</span
							>
						</div>
					</div>
				</div>

				<!-- Visual Column -->
				<div
					class="group relative flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-black/40"
				>
					<div class="absolute inset-0 radar-grid opacity-50"></div>
					<div class="absolute inset-0 bg-linear-to-t from-black/80 to-transparent"></div>
					<div
						class="relative z-10 size-32 rounded-full border border-white/20 bg-linear-to-br from-gray-700 to-black shadow-[0_0_50px_rgba(255,255,255,0.1)] transition-transform duration-700 group-hover:scale-110"
					></div>
					<div class="absolute right-4 bottom-4 left-4 z-20">
						<div class="flex justify-between font-mono text-[10px] text-white/40">
							<span>SCANNING_SURFACE...</span>
							<span>98%</span>
						</div>
						<div class="mt-1 h-1 overflow-hidden rounded-full bg-white/10">
							<div class="h-full w-[98%] bg-primary"></div>
						</div>
					</div>
				</div>
			</div>

			<!-- Footer -->
			<div class="flex justify-end gap-3 border-t border-white/10 bg-black/20 px-8 py-4">
				<button
					class="rounded-lg px-4 py-2 text-xs font-bold tracking-widest text-white/60 uppercase transition-all hover:bg-white/5 hover:text-white"
					onclick={close}>Cancel</button
				>
				<button
					class="rounded-lg bg-primary px-6 py-2 text-xs font-bold tracking-widest text-white uppercase shadow-[0_0_20px_rgba(55,19,236,0.3)] transition-all hover:bg-primary/90"
					>Track Object</button
				>
			</div>
		</div>
	</div>
{/if}
