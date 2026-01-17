<script>
	import { page } from '$app/state';

	let links = [
		{ icon: 'radar', href: '/', label: 'Radar' },
		{ icon: 'satellite_alt', href: '/satellites', label: 'Satellites' },
		{ icon: 'analytics', href: '/analytics', label: 'Analytics' },
		{ icon: 'notifications', href: '/notifications', label: 'Notifications' }
	];
</script>

<aside
	class="hidden h-full w-16 flex-col items-center gap-8 border-r border-white/10 py-6 glass md:flex lg:w-20"
>
	<nav class="flex flex-col gap-6">
		{#each links as link}
			{@const isActive = page.url.pathname === link.href}
			<a
				class="flex size-10 items-center justify-center rounded-lg transition-colors {isActive
					? 'border border-primary/30 bg-primary/20 text-primary'
					: 'text-white/40 hover:bg-white/5 hover:text-white'}"
				href={link.href}
				title={link.label}
			>
				<span class="material-symbols-outlined">{link.icon}</span>
				{#if link.icon === 'notifications'}
					<span class="absolute top-2 right-2 size-2 animate-pulse rounded-full bg-danger"></span>
				{/if}
			</a>
		{/each}
	</nav>
</aside>
