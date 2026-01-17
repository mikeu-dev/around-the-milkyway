<script>
	import TopBar from '$lib/components/TopBar.svelte';
	import Header from '$lib/components/Header.svelte';
	import Sidebar from '$lib/components/Sidebar.svelte';
	import NearEarthObjects from '$lib/components/NearEarthObjects.svelte';
	import RadarMap from '$lib/components/RadarMap.svelte';
	import SystemStatus from '$lib/components/SystemStatus.svelte';
	import DetailModal from '$lib/components/DetailModal.svelte';
	import TimeControls from '$lib/components/ui/TimeControls.svelte';
	import Spectrogram from '$lib/components/ui/Spectrogram.svelte';
</script>

<svelte:head>
	<title>Asteroid Tracker & Warning System - Around the Milky Way</title>
</svelte:head>

<div class="fixed inset-0 z-0 galaxy-bg opacity-40"></div>
<div class="fixed inset-0 z-0 radar-grid"></div>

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
