<header
	class="relative flex items-center justify-between overflow-hidden border-b border-white/10 px-8 py-4 glass"
>
	<!-- FUI Decoration: Scanning Line -->
	<div
		class="absolute top-0 left-0 h-px w-full animate-[scan_3s_linear_infinite] bg-linear-to-r from-transparent via-primary/50 to-transparent"
	></div>

	<div class="flex items-center gap-4">
		<div class="group relative cursor-pointer text-primary">
			<div
				class="absolute -inset-2 rounded-full bg-primary/20 opacity-0 blur transition-opacity duration-500 group-hover:opacity-100"
			></div>
			<svg
				class="relative z-10 size-6"
				fill="none"
				viewBox="0 0 48 48"
				xmlns="http://www.w3.org/2000/svg"
			>
				<path
					d="M44 11.2727C44 14.0109 39.8386 16.3957 33.69 17.6364C39.8386 18.877 44 21.2618 44 24C44 26.7382 39.8386 29.123 33.69 30.3636C39.8386 31.6043 44 33.9891 44 36.7273C44 40.7439 35.0457 44 24 44C12.9543 44 4 40.7439 4 36.7273C4 33.9891 8.16144 31.6043 14.31 30.3636C8.16144 29.123 4 26.7382 4 24C4 21.2618 8.16144 18.877 14.31 17.6364C8.16144 16.3957 4 14.0109 4 11.2727C4 7.25611 12.9543 4 24 4C35.0457 4 44 7.25611 44 11.2727Z"
					fill="currentColor"
				></path>
			</svg>
		</div>
		<h2 class="flex items-center text-lg font-bold tracking-tight">
			Around the Milky Way <span class="mx-2 text-white/40">|</span>
			<span
				class="rounded-sm border border-primary/30 bg-primary/5 px-2 py-0.5 text-sm tracking-widest text-primary uppercase"
				>NEO Tracker</span
			>
		</h2>
	</div>
	<div class="flex items-center gap-6">
		<!-- FUI Decoration: Ticks -->
		<div class="flex gap-1">
			{#each Array.from({ length: 5 }, (_, i) => i) as i (i)}
				<div class="h-3 w-1 skew-x-12 bg-white/20" data-index={i}></div>
			{/each}
		</div>

		<div
			class="flex gap-4 border-r border-white/10 pr-6 font-mono text-xs tracking-widest text-white/50 uppercase"
		>
			<span>Lat: 34.05° N</span>
			<span>Long: 118.24° W</span>
		</div>
		<button
			class="cursor-pointer text-white/60 transition-transform duration-500 hover:rotate-90 hover:text-white"
			><span class="material-symbols-outlined">settings</span></button
		>
	</div>

	<!-- FUI Decoration: Corner Accents -->
	<div class="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-primary/50"></div>
	<div class="absolute right-0 bottom-0 h-4 w-4 border-r border-b border-primary/50"></div>
</header>
