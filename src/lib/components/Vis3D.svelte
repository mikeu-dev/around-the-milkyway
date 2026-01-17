<script>
	import { Canvas } from '@threlte/core';
	import Scene from './3d/Scene.svelte';
	import Effects from './3d/Effects.svelte';
	import { NoToneMapping } from 'three';
</script>

<div class="absolute inset-0 z-0">
	<Canvas toneMapping={NoToneMapping}>
		<Scene />
		<Effects />
	</Canvas>
</div>
