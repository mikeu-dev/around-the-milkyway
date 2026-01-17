<script lang="ts">
	import { gameStore } from '$lib/store.svelte';
	import Vis3D from '$lib/components/Vis3D.svelte';
</script>

<div class="relative flex aspect-square w-full max-w-[800px] items-center justify-center">
	<!-- 3D Visualization -->
	<Vis3D />

	<!-- Overlay UI -->
	<div class="pointer-events-none absolute bottom-10 left-10 z-10 flex gap-4">
		<div class="rounded-lg border-l-2 border-primary px-4 py-2 font-mono text-xs glass">
			<p class="mb-1 text-white/40 uppercase">Scale</p>
			<p>1 AU : 50,000 KM</p>
		</div>
		<div class="rounded-lg border-l-2 border-primary px-4 py-2 font-mono text-xs glass">
			<p class="mb-1 text-white/40 uppercase">Sensitivity</p>
			<p>98.4% ULTRA</p>
		</div>
	</div>
</div>
