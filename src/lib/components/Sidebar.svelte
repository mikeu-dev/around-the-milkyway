<script lang="ts">
	import { page } from '$app/state';
	import { localizeHref } from '$lib/paraglide/runtime';

	let links = [
		{ icon: 'radar', href: '/', label: 'Radar' },
		{ icon: 'satellite_alt', href: '/satellites', label: 'Satellites' },
		{ icon: 'analytics', href: '/analytics', label: 'Analytics' },
		{ icon: 'notifications', href: '/notifications', label: 'Notifications' }
	];
</script>

<aside
	class="relative hidden h-full w-16 flex-col items-center gap-8 border-r border-white/10 py-6 glass md:flex lg:w-20"
>
	<!-- FUI Decoration: Vertical Line -->
	<div
		class="absolute inset-y-0 right-0 w-px bg-linear-to-b from-transparent via-primary/30 to-transparent"
	></div>

	<nav class="z-10 flex flex-col gap-6">
		{#each links as link (link.href)}
			{@const isActive = page.url.pathname === link.href}
			<a
				class="group relative flex size-10 items-center justify-center rounded-lg transition-all duration-300 {isActive
					? 'border border-primary/30 bg-primary/20 text-primary shadow-[0_0_15px_rgba(59,130,246,0.3)]'
					: 'text-white/40 hover:bg-white/5 hover:text-white'}"
				href={localizeHref(link.href)}
				title={link.label}
			>
				<span class="material-symbols-outlined relative z-10">{link.icon}</span>
				{#if link.icon === 'notifications'}
					<span class="absolute top-2 right-2 z-10 size-2 animate-pulse rounded-full bg-danger"
					></span>
				{/if}

				<!-- Hover Effect FUI -->
				{#if !isActive}
					<div
						class="absolute inset-0 scale-110 rounded-lg border border-white/20 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
					></div>
				{/if}
			</a>
		{/each}
	</nav>

	<div class="z-10 mt-auto flex flex-col items-center gap-4">
		<div class="h-12 w-px bg-white/10"></div>
		<div
			class="rotate-180 font-mono text-[10px] text-white/20 uppercase"
			style="writing-mode: vertical-rl;"
		>
			SYS.ONLINE
		</div>
	</div>
</aside>
