<script>
	import { onMount, tick } from 'svelte';
	import { gameStore } from '$lib/store.svelte';
	import { playClickSound } from '$lib/utils/audio';

	let isOpen = $state(false);
	let input = $state('');
	let output = $state([
		{ type: 'info', text: 'ATMOS (Around The Milky Way OS) v1.0.4' },
		{ type: 'info', text: 'Type "help" for available commands.' }
	]);
	/** @type {HTMLInputElement | undefined} */
	let inputRef = $state();
	/** @type {HTMLDivElement | undefined} */
	let outputRef = $state();

	function toggle() {
		isOpen = !isOpen;
		if (isOpen) {
			tick().then(() => inputRef?.focus());
		}
	}

	/** @param {KeyboardEvent} e */
	function handleKeydown(e) {
		if (e.key === '`' || e.key === '~') {
			e.preventDefault();
			toggle();
			return;
		}

		if (!isOpen) return;

		if (e.key === 'Enter') {
			execute(input);
			input = '';
		}
	}

	/** @param {string} cmd */
	function execute(cmd) {
		playClickSound();
		const parts = cmd.trim().split(' ');
		const command = parts[0].toLowerCase();
		const args = parts.slice(1);

		output = [...output, { type: 'input', text: `> ${cmd}` }];

		switch (command) {
			case 'help':
				output = [
					...output,
					{ type: 'info', text: 'Available commands:' },
					{ type: 'info', text: '  scan           - Perform system scan' },
					{ type: 'info', text: '  target [id]    - Select object (e.g., target OBJ-442)' },
					{ type: 'info', text: '  mode [std|th|dbg] - Set view mode' },
					{ type: 'info', text: '  clear          - Clear terminal' }
				];
				break;
			case 'clear':
				output = [];
				break;
			case 'mode':
				if (args[0] === 'th' || args[0] === 'thermal') gameStore.setViewMode('THERMAL');
				else if (args[0] === 'dbg' || args[0] === 'debug') gameStore.setViewMode('DEBUG');
				else if (args[0] === 'std' || args[0] === 'standard') gameStore.setViewMode('STANDARD');
				else output = [...output, { type: 'error', text: 'Invalid mode. Use: std, th, dbg' }];

				output = [...output, { type: 'success', text: `View mode set to ${gameStore.viewMode}` }];
				break;
			case 'target':
				if (args[0]) {
					gameStore.select({
						name: args[0],
						type: 'Manual Target',
						velocity: 'Unknown',
						diameter: 'Unknown'
					});
					output = [...output, { type: 'success', text: `Targeting ${args[0]}...` }];
				} else {
					output = [...output, { type: 'error', text: 'Usage: target [object_id]' }];
				}
				break;
			case 'scan':
				output = [...output, { type: 'warn', text: 'Initiating full spectrum scan...' }];
				setTimeout(() => {
					output = [
						...output,
						{ type: 'success', text: 'Scan complete. No anomalous signatures detected.' }
					];
					scrollToBottom();
				}, 1500);
				break;
			default:
				if (cmd.trim() !== '')
					output = [...output, { type: 'error', text: `Unknown command: ${command}` }];
		}

		scrollToBottom();
	}

	function scrollToBottom() {
		tick().then(() => {
			if (outputRef) outputRef.scrollTop = outputRef.scrollHeight;
		});
	}

	$effect(() => {
		window.addEventListener('keydown', handleKeydown);
		return () => window.removeEventListener('keydown', handleKeydown);
	});
</script>

{#if isOpen}
	<div
		class="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-20 backdrop-blur-sm"
	>
		<div
			class="flex h-full w-full max-w-4xl flex-col rounded-lg border border-primary/50 font-mono text-sm shadow-[0_0_50px_rgba(59,130,246,0.2)] glass"
		>
			<!-- Header -->
			<div
				class="flex items-center justify-between border-b border-primary/30 bg-primary/20 p-2 text-primary"
			>
				<span>TERMINAL://ACCESS_ROOT</span>
				<button onclick={toggle} class="hover:text-white">X</button>
			</div>

			<!-- Output -->
			<div bind:this={outputRef} class="flex-1 space-y-1 overflow-auto p-4 text-white/80">
				{#each output as line}
					<div
						class:text-primary={line.type === 'input'}
						class:text-red-400={line.type === 'error'}
						class:text-green-400={line.type === 'success'}
						class:text-yellow-400={line.type === 'warn'}
						class:text-blue-300={line.type === 'info'}
					>
						{line.text}
					</div>
				{/each}
			</div>

			<!-- Input -->
			<div class="flex items-center gap-2 border-t border-primary/30 bg-black/40 p-4">
				<span class="animate-pulse text-primary">></span>
				<input
					bind:this={inputRef}
					bind:value={input}
					type="text"
					autofocus
					class="flex-1 bg-transparent font-bold text-white outline-none"
					placeholder="Enter command..."
				/>
			</div>
		</div>
	</div>
{/if}
