<script>
	import { onMount, tick } from 'svelte';

	/** @type {{time: string, msg: string}[]} */
	let logs = $state([]);
	/** @type {HTMLDivElement} */
	let container;

	const messages = [
		'Handshake ACK: 0x4F',
		'Telemetry Updated',
		'Orbit Calculated',
		'Signal Strength: 98%',
		'Packet Loss: 0.01%',
		'Re-calibrating Sensors',
		'Deep Space Network: Connected',
		'Encryption: AES-256',
		'Latency: 24ms',
		'Buffer Flush',
		'Syncing with Sat-42',
		'Trajectory Analysis Complete',
		'Warning: Solar Flare Detected',
		'System Check: OK',
		'Memory Usage: 42%',
		'CPU Load: 12%',
		'Thermal Regulation: Active',
		'Power Distribution: Nominal'
	];

	function addLog() {
		const msg = messages[Math.floor(Math.random() * messages.length)];
		const time =
			new Date().toLocaleTimeString('en-US', {
				hour12: false,
				hour: '2-digit',
				minute: '2-digit',
				second: '2-digit'
			}) +
			'.' +
			Math.floor(Math.random() * 999);
		logs = [...logs, { time, msg }].slice(-20); // Keep last 20

		tick().then(() => {
			if (container) {
				container.scrollTop = container.scrollHeight;
			}
		});

		// Random delay for next log
		setTimeout(addLog, Math.random() * 2000 + 500);
	}

	onMount(() => {
		addLog();
	});
</script>

<div
	class="flex h-48 w-80 flex-col overflow-hidden rounded-lg border border-white/10 font-mono text-[10px] glass"
>
	<div class="flex items-center justify-between border-b border-white/10 bg-white/5 px-3 py-1">
		<span class="tracking-widest text-white/40 uppercase">System Log</span>
		<span class="size-1.5 animate-pulse rounded-full bg-primary"></span>
	</div>
	<div bind:this={container} class="scrollbar-hide flex flex-1 flex-col gap-1 overflow-y-auto p-3">
		{#each logs as log (log.time)}
			<div class="flex gap-2 opacity-80 transition-opacity hover:opacity-100">
				<span class="text-white/30">{log.time}</span>
				<span class="text-primary/80">>> {log.msg}</span>
			</div>
		{/each}
	</div>
</div>

<style>
	.scrollbar-hide::-webkit-scrollbar {
		display: none;
	}
	.scrollbar-hide {
		-ms-overflow-style: none;
		scrollbar-width: none;
	}
</style>
