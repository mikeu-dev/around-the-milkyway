<script>
    import { useThrelte, useTask } from '@threlte/core';
    import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
    import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
    import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
    import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
    import { RGBShiftShader } from 'three/addons/shaders/RGBShiftShader.js';
    import { FilmPass } from 'three/addons/postprocessing/FilmPass.js';
    import { Vector2 } from 'three';

    const { scene, renderer, camera, size, renderStage, autoRender } = useThrelte();

    // Disable default auto-render
    $autoRender = false;

    const composer = new EffectComposer(renderer);

    const setup = () => {
        composer.setSize($size.width, $size.height);
        
        // 1. Render Pass
        const renderPass = new RenderPass(scene, $camera);
        composer.addPass(renderPass);

        // 2. Bloom Pass (Glow)
        const bloomPass = new UnrealBloomPass(
            new Vector2($size.width, $size.height),
            1.5,  // strength
            0.4,  // radius
            0.85  // threshold
        );
        composer.addPass(bloomPass);

        // 3. Chromatic Aberration (RGB Shift)
        const rgbShiftPass = new ShaderPass(RGBShiftShader);
        rgbShiftPass.uniforms['amount'].value = 0.0015;
        composer.addPass(rgbShiftPass);

        // 4. Film Grain
        const filmPass = new FilmPass(
            0.15,   // noise intensity
            0.025,  // scanline intensity
            648,    // scanline count
            false   // grayscale
        );
        composer.addPass(filmPass);
    };

    $: if ($size && $camera) {
        setup();
    }

    useTask((delta) => {
        composer.render();
    }, { stage: renderStage, autoInvalidate: false });

</script>
