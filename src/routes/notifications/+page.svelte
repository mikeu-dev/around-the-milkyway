<script>
	let notifications = [
		{
			id: 1,
			title: 'Close Approach Warning',
			message: 'Object 2024-XB9 will pass within 0.024 AU in 4 days.',
			type: 'critical',
			time: '2 mins ago'
		},
		{
			id: 2,
			title: 'System Calibration Complete',
			message: 'Long-range sensors have been successfully recalibrated.',
			type: 'success',
			time: '1 hour ago'
		},
		{
			id: 3,
			title: 'New Object Detected',
			message: 'Unidentified object AST-112 detected in Sector 7G.',
			type: 'warning',
			time: '3 hours ago'
		},
		{
			id: 4,
			title: 'Weekly Report Ready',
			message: 'The orbital analysis report for Week 42 is available.',
			type: 'info',
			time: '1 day ago'
		}
	];

	/** @param {string} type */
	function getIcon(type) {
		switch (type) {
			case 'critical':
				return 'warning';
			case 'warning':
				return 'error';
			case 'success':
				return 'check_circle';
			default:
				return 'info';
		}
	}

	/** @param {string} type */
	function getColor(type) {
		switch (type) {
			case 'critical':
				return 'text-danger';
			case 'warning':
				return 'text-warning';
			case 'success':
				return 'text-green-400';
			default:
				return 'text-blue-400';
		}
	}
</script>

<div class="mx-auto w-full max-w-4xl p-8">
	<header class="mb-8 flex items-center justify-between">
		<div>
			<h1 class="mb-2 text-3xl font-bold">System Notifications</h1>
			<p class="text-white/60">Real-time alerts and simulation logs</p>
		</div>
		<button
			class="cursor-pointer rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold tracking-widest uppercase transition-colors hover:bg-white/10"
		>
			Mark all read
		</button>
	</header>

	<div class="flex flex-col gap-4">
		{#each notifications as note (note.id)}
			<div
				class="rounded-xl border-l-4 p-6 glass {note.type === 'critical'
					? 'border-danger bg-danger/5'
					: note.type === 'warning'
						? 'border-warning bg-warning/5'
						: 'border-white/10'} group cursor-pointer transition-colors hover:bg-white/5"
			>
				<div class="flex gap-4">
					<div class="mt-1">
						<span class="material-symbols-outlined {getColor(note.type)}">{getIcon(note.type)}</span
						>
					</div>
					<div class="flex-1">
						<div class="mb-1 flex items-start justify-between">
							<h3 class="text-lg font-bold">{note.title}</h3>
							<span class="font-mono text-xs text-white/40">{note.time}</span>
						</div>
						<p class="text-sm leading-relaxed text-white/80">{note.message}</p>
					</div>
				</div>
			</div>
		{/each}
	</div>
</div>
