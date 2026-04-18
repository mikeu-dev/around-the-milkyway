<script>
	// Simulated data
	const impactData = [12, 18, 15, 25, 22, 30, 28, 35, 32, 40, 38, 45];
	const maxVal = Math.max(...impactData);
	const points = impactData.map((val, i) => `${i * 90},${150 - (val / maxVal) * 130}`).join(' ');

	const composition = [
		{ label: 'C-Tape (Carbon)', value: 45, color: 'bg-blue-500' },
		{ label: 'S-Type (Stony)', value: 35, color: 'bg-green-500' },
		{ label: 'M-Type (Metallic)', value: 15, color: 'bg-warning' },
		{ label: 'Unknown', value: 5, color: 'bg-danger' }
	];
</script>

<div class="mx-auto w-full max-w-6xl space-y-8 p-8">
	<header class="flex items-center justify-between">
		<div>
			<h1 class="mb-2 text-3xl font-bold">Threat Analytics</h1>
			<p class="text-white/60">Statistical analysis of tracked Near-Earth Objects</p>
		</div>
		<div class="flex gap-2">
			<span class="rounded border border-white/10 bg-white/5 px-3 py-1 text-xs font-bold uppercase"
				>Last 30 Days</span
			>
			<span
				class="rounded border border-white/10 bg-white/5 px-3 py-1 text-xs font-bold uppercase opacity-50"
				>Yearly</span
			>
		</div>
	</header>

	<div class="grid grid-cols-1 gap-8 lg:grid-cols-2">
		<!-- Impact Probability Chart -->
		<div class="rounded-xl border border-white/10 p-6 glass">
			<h3 class="mb-6 flex items-center gap-2 text-lg font-bold">
				<span class="material-symbols-outlined text-danger">trending_up</span>
				Impact Probability Trend
			</h3>
			<div class="relative h-40 w-full">
				<!-- Grid Lines -->
				<div class="pointer-events-none absolute inset-0 flex flex-col justify-between opacity-10">
					<div class="w-full border-t border-white"></div>
					<div class="w-full border-t border-white"></div>
					<div class="w-full border-t border-white"></div>
					<div class="w-full border-t border-white"></div>
				</div>

				<!-- Line Chart -->
				<svg class="h-full w-full overflow-visible">
					<polyline
						fill="none"
						stroke="#ef4444"
						stroke-width="3"
						{points}
						vector-effect="non-scaling-stroke"
						class="drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]"
					/>
					{#each impactData as val, i (i)}
						<circle
							cx="{i * (100 / (impactData.length - 1))}%"
							cy={150 - (val / maxVal) * 130}
							r="4"
							fill="#1a1a1a"
							stroke="#ef4444"
							stroke-width="2"
							class="hover:r-6 cursor-pointer transition-all"
						/>
					{/each}
				</svg>
			</div>
			<div class="mt-4 flex justify-between font-mono text-xs text-white/40 uppercase">
				<span>Jan</span>
				<span>Feb</span>
				<span>Mar</span>
				<span>Apr</span>
				<span>May</span>
				<span>Jun</span>
				<span>Jul</span>
				<span>Aug</span>
				<span>Sep</span>
				<span>Oct</span>
				<span>Nov</span>
				<span>Dec</span>
			</div>
		</div>

		<!-- Composition Stats -->
		<div class="rounded-xl border border-white/10 p-6 glass">
			<h3 class="mb-6 flex items-center gap-2 text-lg font-bold">
				<span class="material-symbols-outlined text-primary">pie_chart</span>
				NEO Composition Distribution
			</h3>
			<div class="space-y-6">
				{#each composition as item (item.label)}
					<div>
						<div class="mb-2 flex justify-between text-xs font-bold tracking-wider uppercase">
							<span class="text-white/80">{item.label}</span>
							<span class="text-white/40">{item.value}%</span>
						</div>
						<div class="h-2 overflow-hidden rounded-full bg-white/5">
							<div class="h-full {item.color}" style="width: {item.value}%"></div>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>

	<!-- Risk Matrix -->
	<div class="rounded-xl border border-white/10 p-6 glass">
		<h3 class="mb-4 flex items-center gap-2 text-lg font-bold">
			<span class="material-symbols-outlined text-warning">grid_view</span>
			Torino Scale Heatmap (Last 12 Months)
		</h3>
		<div class="grid h-12 grid-cols-12 gap-1">
			<!-- Simulated Heatmap items -->
			{#each Array.from({ length: 48 }, (_, i) => i) as i (i)}
				<div
					class="bg-white/{Math.random() > 0.8
						? '20'
						: '5'} cursor-pointer rounded-sm transition-colors hover:bg-primary"
					title="Risk Event"
					data-index={i}
				></div>
			{/each}
		</div>
	</div>
</div>
