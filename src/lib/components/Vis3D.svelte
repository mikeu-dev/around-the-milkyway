<script>
	import { Canvas } from '@threlte/core';
	import Scene from './3d/Scene.svelte';
	import { NoToneMapping } from 'three';
</script>

<div class="absolute inset-0 z-0">
	<Canvas toneMapping={NoToneMapping}>
		<Scene />
		<!-- Note: Post-processing in Threlte v7 often requires <T.EffectComposer> if avoiding manual management. 
             Since we are manual, we skip adding it here to prevent conflict if we use the simple wrapper approach.
             Actually, for now, let's stick to standard Threlte/Three rendering without complex composer to avoid errors 
             if dependencies are mismatched. We will use emissive materials for "glow". 
        -->
	</Canvas>
</div>
