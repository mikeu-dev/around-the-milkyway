<script>
	import { useThrelte } from '@threlte/core';
	import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer';
	import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass';
	import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass';
	import { Vector2 } from 'three';
	import { useFrame } from '@threlte/core';

	const { scene, renderer, camera, size } = useThrelte();

	const composer = new EffectComposer(renderer);

	// Resize handler
	$: composer.setSize($size.width, $size.height);

	const setupEffect = () => {
		composer.addPass(new RenderPass(scene, $camera));

		const bloomPass = new UnrealBloomPass(
			new Vector2($size.width, $size.height),
			1.5, // strength
			0.4, // radius
			0.85 // threshold
		);
		composer.addPass(bloomPass);
	};

	setupEffect();

	useFrame((_, delta) => {
		composer.render();
	});
</script>
