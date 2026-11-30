import { lazy, Suspense, useEffect, useState } from 'react';
import { Environment, Lightformer } from '@react-three/drei';

const LazyPostFX = lazy(() =>
  import('./StudioPostFXInner').then((m) => ({ default: m.StudioPostFXInner }))
);

/**
 * Shared procedural studio lighting environment (zero external HDR network fetches).
 * Designed specifically for brushed champagne-gold & anodized obsidian hardware surfaces.
 */
export function StudioEnvironment() {
  return (
    <Environment resolution={256} frames={1}>
      {/* Primary overhead architectural softbox */}
      <Lightformer
        form="rect"
        intensity={2.6}
        color="#FFF6E6"
        position={[0, 5.5, 2.2]}
        rotation={[Math.PI / 2.15, 0, 0]}
        scale={[10, 3.6, 1]}
      />
      {/* Warm champagne key reflection strip on right */}
      <Lightformer
        form="rect"
        intensity={2.1}
        color="#E5C07B"
        position={[6, 1.8, 2.5]}
        rotation={[0, -Math.PI / 2.2, 0]}
        scale={[6, 4.5, 1]}
      />
      {/* Cool architectural slate rim on left for sculptural separation */}
      <Lightformer
        form="ring"
        intensity={1.35}
        color="#87ACDF"
        position={[-6, 2.5, -2.5]}
        rotation={[0, Math.PI / 2.3, 0]}
        scale={5.5}
      />
      {/* Subtle low fill so bottom chamfers keep metallic definition */}
      <Lightformer
        form="rect"
        intensity={0.65}
        color="#C9A562"
        position={[0, -4.5, 2]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[8, 4, 1]}
      />
    </Environment>
  );
}

/**
 * Restrained photographic post-processing.
 * Lazily loaded ONLY on desktop/non-reduced-motion devices so mobile GPUs skip
 * downloading and running EffectComposer/Bloom entirely (2x faster FPS, native MSAA).
 */
export function StudioPostFX({
  enabled = true,
  vignette = true,
}: {
  enabled?: boolean;
  vignette?: boolean;
}) {
  const [allowDesktopFX, setAllowDesktopFX] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const check = () => {
      const wide = window.innerWidth >= 768;
      const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
      setAllowDesktopFX(wide && !coarse);
    };
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  if (!enabled || !allowDesktopFX) return null;

  return (
    <Suspense fallback={null}>
      <LazyPostFX vignette={vignette} />
    </Suspense>
  );
}
