<script lang="ts">
	import { T, useTask } from '@threlte/core';
	import { OrbitControls, Stars, Float } from '@threlte/extras';
	import * as THREE from 'three';
	import { gameStore } from '$lib/store.svelte';

	// Rotation state
	let rotation = 0;

	// Camera animation & Tracking
	let cameraZ = 50;
	let targetPosition = [0, 0, 0];
	let isTracking = false;

	interface SpaceObject {
		id: string;
		type: string;
		color: string;
		position: [number, number, number];
		size: number;
	}

	const objects: SpaceObject[] = [
		{ id: 'OBJ-442', type: 'Asteroid-M', color: '#ffbf00', position: [-4, 2, 0], size: 0.2 },
		{ id: '2024-XB9', type: 'PHO CLASS V', color: '#ef4444', position: [3, -3, 2], size: 0.3 },
		{ id: 'NEO-901', type: 'Apollo Class', color: '#60a5fa', position: [-2, -4, -2], size: 0.15 },
		{ id: 'AST-112', type: 'Unknown', color: '#ffffff', position: [4, 4, -1], size: 0.25 }
	];

	useTask((delta) => {
		rotation += delta * 0.1;

		// Simple fly-in
		if (cameraZ > 12 && !isTracking) {
			cameraZ -= delta * 20;
			if (cameraZ < 12) cameraZ = 12;
		}

		// Camera Tracking Lerp
		const selected = gameStore.selectedObject;
		if (selected) {
			const obj = objects.find((o) => o.id === selected.name);
			if (obj) {
				targetPosition[0] += (obj.position[0] - targetPosition[0]) * delta * 2;
				targetPosition[1] += (obj.position[1] - targetPosition[1]) * delta * 2;
				targetPosition[2] += (obj.position[2] - targetPosition[2]) * delta * 2;
				isTracking = true;
			}
		} else {
			// Return to center
			targetPosition[0] += (0 - targetPosition[0]) * delta * 2;
			targetPosition[1] += (0 - targetPosition[1]) * delta * 2;
			targetPosition[2] += (0 - targetPosition[2]) * delta * 2;
			isTracking = false;
		}
	});

	import { playHoverSound, playClickSound } from '$lib/utils/audio';
</script>

<T.PerspectiveCamera
	makeDefault
	position={[
		targetPosition[0],
		targetPosition[1] + 8,
		targetPosition[2] + (isTracking ? 5 : cameraZ)
	]}
	fov={45}
>
	<OrbitControls
		target={[targetPosition[0], targetPosition[1], targetPosition[2]]}
		enableZoom={true}
		enablePan={false}
		autoRotate={!isTracking}
		autoRotateSpeed={0.5}
		maxDistance={20}
		minDistance={2}
	/>
</T.PerspectiveCamera>

<T.AmbientLight
	intensity={gameStore.viewMode === 'THERMAL' ? 0.5 : 0.2}
	color={gameStore.viewMode === 'THERMAL' ? '#ff4000' : '#ffffff'}
/>
<T.DirectionalLight position={[10, 10, 5]} intensity={1.5} color="#ffffff" />
<T.PointLight
	position={[-10, -10, -5]}
	intensity={0.5}
	color={gameStore.viewMode === 'DEBUG' ? '#00ff00' : '#4ade80'}
/>

<!-- Background Stars -->
{#if gameStore.viewMode !== 'THERMAL'}
	<Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
{/if}

<!-- Earth Representation (Wireframe) -->
<T.Group rotation.y={rotation}>
	<T.Mesh>
		<T.SphereGeometry args={[1.5, 64, 64]} />
		<!-- Custom Holographic Shader -->
		<T.ShaderMaterial
			transparent
			uniforms={{
				time: { value: 0 },
				color: {
					value: new THREE.Color(
						gameStore.viewMode === 'THERMAL'
							? '#ff0000'
							: gameStore.viewMode === 'DEBUG'
								? '#00ff00'
								: '#3b82f6'
					)
				}
			}}
			vertexShader={`
                varying vec3 vNormal;
                varying vec2 vUv;
                void main() {
                    vNormal = normalize(normalMatrix * normal);
                    vUv = uv;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `}
			fragmentShader={`
                uniform vec3 color;
                uniform float time;
                varying vec3 vNormal;
                varying vec2 vUv;

                void main() {
                    // Fresnel
                    float viewDir = dot(vNormal, vec3(0.0, 0.0, 1.0));
                    float fresnel = pow(1.0 - abs(viewDir), 2.0);

                    // Scanlines
                    float scanline = sin(vUv.y * 50.0 - time * 2.0) * 0.5 + 0.5;
                    float scanbeam = smoothstep(0.4, 0.6, abs(fract(vUv.y * 3.0 - time * 0.5) - 0.5));

                    // Combine
                    float alpha = fresnel * 0.8 + scanline * 0.1 + scanbeam * 0.3;
                    
                    gl_FragColor = vec4(color, alpha * 0.6);
                }
            `}
		/>
	</T.Mesh>
	<T.Mesh>
		<T.SphereGeometry args={[1.3, 32, 32]} />
		<T.MeshBasicMaterial color="#000000" />
	</T.Mesh>
</T.Group>

<!-- Orbits & Objects -->
{#each objects as obj (obj.id)}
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
			<T.MeshBasicMaterial
				color={gameStore.viewMode === 'THERMAL'
					? '#ff8000'
					: gameStore.viewMode === 'DEBUG'
						? '#00ff00'
						: obj.color}
				side={2}
				transparent
				opacity={0.1}
			/>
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
