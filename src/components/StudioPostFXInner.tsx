import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';

export function StudioPostFXInner({ vignette = true }: { vignette?: boolean }) {
  if (vignette) {
    return (
      <EffectComposer multisampling={0}>
        <Bloom
          mipmapBlur
          luminanceThreshold={0.94}
          luminanceSmoothing={0.28}
          intensity={0.3}
        />
        <Vignette eskil={false} offset={0.26} darkness={0.38} />
      </EffectComposer>
    );
  }

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        mipmapBlur
        luminanceThreshold={0.95}
        luminanceSmoothing={0.28}
        intensity={0.28}
      />
    </EffectComposer>
  );
}
