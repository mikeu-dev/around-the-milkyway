<script>
	let satellites = [
		{ id: 'SAT-001', name: 'Telstar 19V', type: 'Communication', status: 'Active', signal: 98 },
		{ id: 'SAT-023', name: 'Hubble Legacy', type: 'Research', status: 'Active', signal: 85 },
		{ id: 'SAT-104', name: 'SpyGlass X', type: 'Surveillance', status: 'Active', signal: 92 },
		{ id: 'SAT-299', name: 'Sentinel-6', type: 'Weather', status: 'Maintenance', signal: 45 },
		{ id: 'SAT-312', name: 'Starlink-3122', type: 'Internet', status: 'Active', signal: 99 },
		{ id: 'SAT-455', name: 'ISS-Relay', type: 'Relay', status: 'Active', signal: 100 },
		{ id: 'SAT-567', name: 'GPS-III-04', type: 'Navigation', status: 'Active', signal: 96 },
		{ id: 'SAT-881', name: 'Landsat 9', type: 'Imaging', status: 'Calibrating', signal: 60 }
	];

	/** @param {number} strength */
	function getSignalColor(strength) {
		if (strength >= 90) return 'bg-green-400';
		if (strength >= 70) return 'bg-blue-400';
		if (strength >= 50) return 'bg-warning';
		return 'bg-danger';
	}
</script>

<div class="mx-auto w-full max-w-6xl p-8">
	<header class="mb-8 flex items-center justify-between">
		<div>
			<h1 class="mb-2 text-3xl font-bold">Active Satellites</h1>
			<p class="text-white/60">Monitoring grid for orbital assets</p>
		</div>
		<div class="flex gap-4">
			<div class="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 glass">
				<span class="size-2 animate-pulse rounded-full bg-green-400"></span>
				<span class="text-xs font-bold tracking-widest uppercase">Network Online</span>
			</div>
		</div>
	</header>

	<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
		{#each satellites as sat (sat.id)}
			<div
				class="group rounded-xl border border-white/10 p-6 glass transition-all duration-300 hover:-translate-y-1 hover:border-primary/50"
			>
				<div class="mb-4 flex items-start justify-between">
					<span
						class="material-symbols-outlined text-white/20 transition-colors group-hover:text-primary"
					>
						{sat.type === 'Communication'
							? 'satellite_alt'
							: sat.type === 'Research'
								? 'science'
								: sat.type === 'Internet'
									? 'wifi'
									: 'public'}
					</span>
					<span class="rounded bg-white/5 px-2 py-1 font-mono text-[10px] text-white/60 uppercase"
						>{sat.id}</span
					>
				</div>

				<h3 class="mb-1 text-lg font-bold">{sat.name}</h3>
				<p class="mb-6 text-xs text-white/50">{sat.type} Satellite</p>

				<div class="space-y-2">
					<div
						class="flex justify-between text-[10px] font-bold tracking-wider text-white/40 uppercase"
					>
						<span>Signal</span>
						<span>{sat.signal}%</span>
					</div>
					<div class="h-1 overflow-hidden rounded-full bg-white/10">
						<div
							class="h-full {getSignalColor(sat.signal)} transition-all duration-1000 ease-out"
							style="width: {sat.signal}%"
						></div>
					</div>
				</div>

				<div class="mt-4 flex items-center justify-between border-t border-white/5 pt-4">
					<span
						class="text-[10px] font-bold tracking-widest uppercase text-{sat.status === 'Active'
							? 'green-400'
							: 'warning'}"
					>
						{sat.status}
					</span>
					<button class="text-xs text-white/20 transition-colors hover:text-white"> PING </button>
				</div>
			</div>
		{/each}
	</div>
</div>
