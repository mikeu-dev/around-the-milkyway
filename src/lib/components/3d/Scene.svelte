<script>
	import { T, useFrame } from '@threlte/core';
	import { OrbitControls, Stars, Float } from '@threlte/extras';
	import { gameStore } from '$lib/store.svelte';

	// Rotation state
	// Camera animation
	let cameraZ = 50;

	useFrame((_, delta) => {
		rotation += delta * 0.1;

		// Simple fly-in
		if (cameraZ > 12) {
			cameraZ -= delta * 20;
			if (cameraZ < 12) cameraZ = 12;
		}
	});

	const objects = [
		{ id: 'OBJ-442', type: 'Asteroid-M', color: '#ffbf00', position: [-4, 2, 0], size: 0.2 },
		{ id: '2024-XB9', type: 'PHO CLASS V', color: '#ef4444', position: [3, -3, 2], size: 0.3 },
		{ id: 'NEO-901', type: 'Apollo Class', color: '#60a5fa', position: [-2, -4, -2], size: 0.15 },
		{ id: 'AST-112', type: 'Unknown', color: '#ffffff', position: [4, 4, -1], size: 0.25 }
	];

	import { playHoverSound, playClickSound } from '$lib/utils/audio';
</script>

<T.PerspectiveCamera makeDefault position={[0, 8, cameraZ]} fov={45}>
	<OrbitControls
		enableZoom={true}
		enablePan={false}
		autoRotate={true}
		autoRotateSpeed={0.5}
		maxDistance={20}
		minDistance={5}
	/>
</T.PerspectiveCamera>

<T.AmbientLight intensity={0.2} />
<T.DirectionalLight position={[10, 10, 5]} intensity={1.5} color="#ffffff" />
<T.PointLight position={[-10, -10, -5]} intensity={0.5} color="#4ade80" />

<!-- Background Stars -->
<Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

<!-- Earth Representation (Wireframe) -->
<T.Group rotation.y={rotation}>
	<T.Mesh>
		<T.SphereGeometry args={[1.5, 32, 32]} />
		<T.MeshStandardMaterial color="#3b82f6" wireframe transparent opacity={0.3} />
	</T.Mesh>
	<T.Mesh>
		<T.SphereGeometry args={[1.4, 32, 32]} />
		<T.MeshBasicMaterial color="#000000" />
	</T.Mesh>
</T.Group>

<!-- Orbits & Objects -->
{#each objects as obj}
	<T.Group rotation.y={rotation * 0.5}>
		<!-- Orbit Line (Torus) - Simplified as Ring for now or just visual placement -->
		<T.Mesh rotation.x={Math.PI / 2}>
			<T.RingGeometry
				args={[
					Math.sqrt(obj.position[0] ** 2 + obj.position[1] ** 2 + obj.position[2] ** 2) - 0.02,
					Math.sqrt(obj.position[0] ** 2 + obj.position[1] ** 2 + obj.position[2] ** 2) + 0.02,
					64
				]}
			/>
			<T.MeshBasicMaterial color={obj.color} side={2} transparent opacity={0.1} />
		</T.Mesh>

		<!-- Object -->
		<Float speed={2} rotationIntensity={1} floatIntensity={1}>
			<T.Mesh
				position={obj.position}
				onclick={() => {
					playClickSound();
					gameStore.select({
						name: obj.id,
						type: obj.type,
						velocity: 'Unknown',
						diameter: 'Unknown'
					});
				}}
				onpointerenter={() => {
					document.body.style.cursor = 'pointer';
					playHoverSound();
				}}
				onpointerleave={() => (document.body.style.cursor = 'default')}
			>
				<T.IcosahedronGeometry args={[obj.size, 1]} />
				<T.MeshStandardMaterial
					color={obj.color}
					emissive={obj.color}
					emissiveIntensity={2}
					toneMapped={false}
				/>
			</T.Mesh>
		</Float>
	</T.Group>
{/each}
