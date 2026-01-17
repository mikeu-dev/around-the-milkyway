<script>
	import { Canvas } from '@threlte/core';
	import Scene from './3d/Scene.svelte';
	import { NoToneMapping } from 'three';
</script>

<div class="absolute inset-0 z-0">
	<Canvas toneMapping={NoToneMapping}>
		<Scene />
	</Canvas>
</div>
