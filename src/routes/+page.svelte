<script>
	import { gameStore } from '$lib/store.svelte';
	import TopBar from '$lib/components/TopBar.svelte';
	import Header from '$lib/components/Header.svelte';
	import Sidebar from '$lib/components/Sidebar.svelte';
	import NearEarthObjects from '$lib/components/NearEarthObjects.svelte';
	import RadarMap from '$lib/components/RadarMap.svelte';
	import SystemStatus from '$lib/components/SystemStatus.svelte';
	import DetailModal from '$lib/components/DetailModal.svelte';
	import TimeControls from '$lib/components/ui/TimeControls.svelte';
	import Spectrogram from '$lib/components/ui/Spectrogram.svelte';
	import SystemLog from '$lib/components/ui/SystemLog.svelte';
	import Terminal from '$lib/components/ui/Terminal.svelte';
	import BootScreen from '$lib/components/ui/BootScreen.svelte';
    
    /** @type {('STANDARD' | 'THERMAL' | 'DEBUG')[]} */
    const modes = ['STANDARD', 'THERMAL', 'DEBUG'];
</script>

<svelte:head>
	<title>Asteroid Tracker & Warning System - Around the Milky Way</title>
</svelte:head>

<div class="fixed inset-0 z-0 galaxy-bg opacity-40"></div>
<div class="fixed inset-0 z-0 radar-grid"></div>

<BootScreen />

<!-- Modal -->
<DetailModal />

<!-- Top Warning Bar -->
<TopBar />

<!-- Main Content Area -->
<div class="relative z-10 flex h-[calc(100vh-45px)] w-full flex-col">
	<Header />

	<div class="flex flex-1 overflow-hidden">
		<Sidebar />

		<main class="relative flex flex-1 items-center justify-center overflow-hidden bg-black/40 p-8">
			<RadarMap />
		</main>

		<NearEarthObjects />
	</div>
</div>

<!-- Floating Status Bar -->
<SystemStatus />
<div class="fixed bottom-6 left-20 z-50">
	<Spectrogram />
</div>
<TimeControls />

<!-- System Log -->
<div class="fixed right-[450px] bottom-6 z-50">
	<SystemLog />
</div>

<!-- View Mode Switcher -->
<div class="fixed top-24 right-8 z-50 flex flex-col gap-2">
	{#each /** @type {('STANDARD' | 'THERMAL' | 'DEBUG')[]} */ (['STANDARD', 'THERMAL', 'DEBUG'] as mode}
		<button
			class="group flex w-32 items-center justify-between rounded-lg border border-white/10 px-4 py-2 text-left font-mono text-xs glass transition-all hover:bg-white/10 {gameStore.viewMode ===
			mode
				? 'border-primary/50 bg-primary/20 text-primary'
				: 'text-white/40'}"
			onclick={() => gameStore.setViewMode(mode)}
		>
			<span>{mode}</span>
			<span
				class="size-1.5 rounded-full {gameStore.viewMode === mode
					? 'animate-pulse bg-primary'
					: 'bg-white/20 group-hover:bg-white'}"
			></span>
		</button>
	{/each}
</div>

<Terminal />

<svelte:window
	onkeydown={(e) => {
		if (e.key === '1') gameStore.setViewMode('STANDARD');
		if (e.key === '2') gameStore.setViewMode('THERMAL');
		if (e.key === '3') gameStore.setViewMode('DEBUG');
		if (e.key === 'Escape') gameStore.clear();
	}}
/>
