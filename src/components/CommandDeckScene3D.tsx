import { Suspense, useEffect, useRef, useState, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, useTexture } from '@react-three/drei';
import { RoundedBox } from './RoundedBox';
import { easing } from 'maath';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';
import type { DeskArtifact } from '../data/copy';
import { StudioEnvironment, StudioPostFX } from './StudioStage3D';

interface CommandDeckScene3DProps {
  onSelect: (id: DeskArtifact['id']) => void;
  reducedMotion: boolean;
}

interface OrbitState {
  angle: number;
  pitch: number;
  vAngle: number;
  vPitch: number;
  dragging: boolean;
}

function StudioDeskWorld({
  orbitRef,
  onSelect,
  reducedMotion,
}: {
  orbitRef: MutableRefObject<OrbitState>;
  onSelect: (id: DeskArtifact['id']) => void;
  reducedMotion: boolean;
}) {
  const [hovered, setHovered] = useState<DeskArtifact['id'] | null>(null);
  const monitorRef = useRef<THREE.Group>(null);
  const tabletRef = useRef<THREE.Group>(null);
  const journalRef = useRef<THREE.Group>(null);
  const bookRef = useRef<THREE.Group>(null);
  const lookAtTarget = useRef(new THREE.Vector3(0, 0.34, 0));
  const lastCamera = useRef(new THREE.Vector3());
  const lastLift = useRef([0, 0, 0, 0]);
  const invalidate = useThree((state) => state.invalidate);
  const day = useTheme().theme === 'day';

  const [notionTex, financeTex, kidsTex] = useTexture([
    '/assets/img/notion-dashboard-800.webp',
    '/assets/img/finance-dashboard-480.webp',
    '/assets/img/kids-science-storybooks-480.webp',
  ]);

  useEffect(() => {
    [notionTex, financeTex, kidsTex].forEach((tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      tex.needsUpdate = true;
    });
    invalidate();
    const id = requestAnimationFrame(() => invalidate());
    return () => cancelAnimationFrame(id);
  }, [notionTex, financeTex, kidsTex, invalidate]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const orb = orbitRef.current;

    // Weighty physical inertia after dragging the 3D desk
    if (!orb.dragging) {
      orb.angle += orb.vAngle * dt * 60;
      orb.pitch = Math.max(0.28, Math.min(0.86, orb.pitch + orb.vPitch * dt * 60));
      const friction = Math.exp(-5.0 * dt);
      orb.vAngle *= friction;
      orb.vPitch *= friction;
    }

    const targetAngle = orb.angle;
    const targetRadius = 7.7;
    const targetCamY = 2.0 + orb.pitch * 3.5;
    const desiredLook: [number, number, number] = [0, 0.22, 0];

    const desiredX = Math.sin(targetAngle) * targetRadius;
    const desiredZ = Math.cos(targetAngle) * targetRadius;

    easing.damp3(state.camera.position, [desiredX, targetCamY, desiredZ], 0.22, dt);
    easing.damp3(lookAtTarget.current, desiredLook, 0.22, dt);
    state.camera.lookAt(lookAtTarget.current);

    const targetLift = (id: DeskArtifact['id'], base: number) => {
      if (reducedMotion) return base;
      if (hovered === id) return base + 0.14;
      return base;
    };

    if (monitorRef.current) {
      easing.damp(monitorRef.current.position, 'y', targetLift('monitor', 0.12), 0.18, dt);
    }
    if (tabletRef.current) {
      easing.damp(tabletRef.current.position, 'y', targetLift('tablet', 0.29), 0.18, dt);
    }
    if (journalRef.current) {
      easing.damp(journalRef.current.position, 'y', targetLift('journal', 0.18), 0.18, dt);
    }
    if (bookRef.current) {
      easing.damp(bookRef.current.position, 'y', targetLift('book', 0.16), 0.18, dt);
    }

    const cameraMoved = state.camera.position.distanceToSquared(lastCamera.current) > 1e-9;
    lastCamera.current.copy(state.camera.position);
    const lifting = [monitorRef, tabletRef, journalRef, bookRef].some((ref, i) => {
      const y = ref.current?.position.y ?? 0;
      const moved = Math.abs(y - lastLift.current[i]) > 1e-5;
      lastLift.current[i] = y;
      return moved;
    });
    if (orb.dragging || cameraMoved || lifting) invalidate();
  });

  const setCursor = (over: boolean) => {
    if (typeof document !== 'undefined') {
      document.body.style.cursor = over ? 'pointer' : '';
    }
  };

  return (
    <group position={[0, -0.38, 0]}>
      {/* Dark Architectural Walnut Desk Surface */}
      <RoundedBox args={[6.8, 0.2, 4.0]} radius={0.09} smoothness={4} position={[0, 0, 0]}>
        <meshStandardMaterial color={day ? '#7A5638' : '#3A281B'} roughness={0.48} metalness={0.1} />
      </RoundedBox>
      {/* Brushed-Brass Perimeter Inlay */}
      <RoundedBox args={[6.84, 0.036, 4.04]} radius={0.018} smoothness={2} position={[0, 0.07, 0]}>
        <meshStandardMaterial color="#B59150" roughness={0.24} metalness={0.88} />
      </RoundedBox>
      {/* Matte Obsidian Leather Desk Mat */}
      <RoundedBox args={[3.95, 0.022, 1.95]} radius={0.04} smoothness={3} position={[0, 0.11, 0.22]}>
        <meshStandardMaterial color="#0C1018" roughness={0.82} metalness={0.06} />
      </RoundedBox>

      {/* Sculpted Brushed-Brass Architect's Desk Lamp */}
      <group position={[-2.65, 0.11, -1.25]} rotation={[0, 0.48, 0]}>
        <mesh position={[0, 0.03, 0]}>
          <cylinderGeometry args={[0.32, 0.36, 0.06, 32]} />
          <meshStandardMaterial color="#B99552" metalness={0.88} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.65, -0.05]} rotation={[0.14, 0, 0]}>
          <cylinderGeometry args={[0.024, 0.028, 1.28, 16]} />
          <meshStandardMaterial color="#A68548" metalness={0.88} roughness={0.24} />
        </mesh>
        <mesh position={[0.26, 1.24, 0.1]} rotation={[0.42, 0, -0.45]}>
          <coneGeometry args={[0.24, 0.32, 28, 1, false]} />
          <meshStandardMaterial color="#C9A562" metalness={0.88} roughness={0.2} />
        </mesh>
        <mesh position={[0.31, 1.14, 0.16]} rotation={[Math.PI / 2 + 0.4, 0, -0.45]}>
          <circleGeometry args={[0.18, 24]} />
          <meshStandardMaterial
            color="#FFF2D4"
            emissive="#F0C77B"
            emissiveIntensity={2.0}
            toneMapped={false}
          />
        </mesh>
        <pointLight position={[0.42, 1.0, 0.35]} intensity={1.35} distance={4.8} color="#FFE4B0" />
      </group>

      {/* Slim Anodized Keyboard & Trackpad */}
      <group position={[0, 0.125, -0.02]}>
        <RoundedBox args={[1.65, 0.028, 0.56]} radius={0.014} smoothness={2} position={[-0.22, 0, 0]}>
          <meshStandardMaterial color="#1F2532" metalness={0.78} roughness={0.28} />
        </RoundedBox>
        <RoundedBox args={[0.52, 0.022, 0.54]} radius={0.012} smoothness={2} position={[0.98, 0, 0]}>
          <meshStandardMaterial color="#181E29" metalness={0.72} roughness={0.22} />
        </RoundedBox>
      </group>

      {/* Ceramic Studio Espresso Cup on Brass Saucer */}
      <group position={[2.65, 0.11, -0.95]}>
        <mesh position={[0, 0.015, 0]}>
          <cylinderGeometry args={[0.28, 0.25, 0.028, 28]} />
          <meshStandardMaterial color="#B59150" metalness={0.86} roughness={0.24} />
        </mesh>
        <mesh position={[0, 0.15, 0]}>
          <cylinderGeometry args={[0.17, 0.145, 0.26, 28]} />
          <meshStandardMaterial color="#1C2029" roughness={0.32} metalness={0.12} />
        </mesh>
      </group>

      {/* 1. STUDIO DISPLAY — Notion Life OS */}
      <group
        ref={monitorRef}
        position={[0, 0.12, -1.0]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered('monitor');
          setCursor(true);
        }}
        onPointerOut={() => {
          setHovered((h) => (h === 'monitor' ? null : h));
          setCursor(false);
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect('monitor');
        }}
      >
        <RoundedBox args={[1.05, 0.045, 0.58]} radius={0.02} position={[0, 0.022, 0.08]}>
          <meshStandardMaterial color="#2D3443" metalness={0.88} roughness={0.22} />
        </RoundedBox>
        <RoundedBox args={[0.22, 0.7, 0.065]} radius={0.02} position={[0, 0.38, -0.06]}>
          <meshStandardMaterial color="#282F3D" metalness={0.86} roughness={0.24} />
        </RoundedBox>
        <RoundedBox args={[3.04, 1.79, 0.085]} radius={0.065} smoothness={4} position={[0, 1.2, 0.02]}>
          <meshStandardMaterial
            color={hovered === 'monitor' ? '#D6B16B' : '#1E2431'}
            emissive={hovered === 'monitor' ? '#8C6A2E' : '#000000'}
            emissiveIntensity={hovered === 'monitor' ? 0.35 : 0}
            metalness={0.86}
            roughness={0.22}
          />
        </RoundedBox>
        <mesh position={[0, 1.2, 0.066]}>
          <planeGeometry args={[2.86, 1.61]} />
          <meshBasicMaterial map={notionTex} toneMapped={false} />
        </mesh>
        <mesh position={[0, 1.2, 0.069]}>
          <planeGeometry args={[2.86, 1.61]} />
          <meshPhysicalMaterial
            transparent
            opacity={0.035}
            roughness={0.05}
            clearcoat={1}
            clearcoatRoughness={0.06}
            color="#FFF4DF"
          />
        </mesh>
      </group>

      {/* 2. PRO TABLET — Finance Sheets Suite */}
      <group
        ref={tabletRef}
        position={[-1.98, 0.29, 0.58]}
        rotation={[-Math.PI / 2 + 0.24, 0.06, 0.24]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered('tablet');
          setCursor(true);
        }}
        onPointerOut={() => {
          setHovered((h) => (h === 'tablet' ? null : h));
          setCursor(false);
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect('tablet');
        }}
      >
        <RoundedBox args={[1.82, 1.1, 0.068]} radius={0.055} smoothness={4}>
          <meshStandardMaterial
            color={hovered === 'tablet' ? '#E5C07B' : '#252C3A'}
            emissive={hovered === 'tablet' ? '#8C6A2E' : '#000000'}
            emissiveIntensity={hovered === 'tablet' ? 0.35 : 0}
            metalness={0.88}
            roughness={0.2}
          />
        </RoundedBox>
        <mesh position={[0, 0, 0.037]}>
          <planeGeometry args={[1.68, 0.945]} />
          <meshBasicMaterial map={financeTex} toneMapped={false} />
        </mesh>
        <mesh position={[0, -0.68, 0.01]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.022, 0.022, 1.15, 16]} />
          <meshStandardMaterial color="#D6B16B" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* 3. LINEN & BRASS JOURNAL — Canva Journals Vault */}
      <group
        ref={journalRef}
        position={[2.02, 0.18, 0.36]}
        rotation={[0, -0.22, 0]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered('journal');
          setCursor(true);
        }}
        onPointerOut={() => {
          setHovered((h) => (h === 'journal' ? null : h));
          setCursor(false);
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect('journal');
        }}
      >
        <RoundedBox args={[1.18, 0.13, 1.56]} radius={0.012} smoothness={2} position={[0.02, 0, 0]}>
          <meshStandardMaterial color="#F3ECDE" roughness={0.86} metalness={0.02} />
        </RoundedBox>
        <RoundedBox args={[1.24, 0.024, 1.64]} radius={0.012} smoothness={2} position={[0, 0.074, 0]}>
          <meshStandardMaterial
            color={hovered === 'journal' ? '#F4EBDA' : '#E2D6BE'}
            roughness={0.72}
            metalness={0.04}
          />
        </RoundedBox>
        <RoundedBox args={[1.24, 0.024, 1.64]} radius={0.012} smoothness={2} position={[0, -0.074, 0]}>
          <meshStandardMaterial color="#D8CAAF" roughness={0.75} metalness={0.04} />
        </RoundedBox>
        <RoundedBox args={[0.06, 0.17, 1.64]} radius={0.016} smoothness={2} position={[-0.6, 0, 0]}>
          <meshStandardMaterial color="#C9A562" metalness={0.62} roughness={0.34} />
        </RoundedBox>
        <mesh position={[0.38, 0.09, 0]}>
          <boxGeometry args={[0.13, 0.01, 1.65]} />
          <meshStandardMaterial color="#D6B16B" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[-0.14, 0.09, -0.26]}>
          <boxGeometry args={[0.44, 0.008, 0.15]} />
          <meshStandardMaterial color="#9C7B3E" metalness={0.85} roughness={0.26} />
        </mesh>
        <mesh position={[-0.12, 0.115, 0.36]} rotation={[0, 0.45, Math.PI / 2]}>
          <cylinderGeometry args={[0.026, 0.022, 1.08, 16]} />
          <meshStandardMaterial color="#D6B16B" metalness={0.92} roughness={0.18} />
        </mesh>
      </group>

      {/* 4. ILLUSTRATED HARDCOVER STORYBOOK — Kids Science Storybooks */}
      <group
        ref={bookRef}
        position={[0.12, 0.16, 0.96]}
        rotation={[0, 0.09, 0]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered('book');
          setCursor(true);
        }}
        onPointerOut={() => {
          setHovered((h) => (h === 'book' ? null : h));
          setCursor(false);
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect('book');
        }}
      >
        <RoundedBox args={[1.5, 0.12, 0.85]} radius={0.01} smoothness={2} position={[0.02, 0, 0]}>
          <meshStandardMaterial color="#F2EBD9" roughness={0.88} metalness={0.02} />
        </RoundedBox>
        <RoundedBox args={[1.58, 0.16, 0.91]} radius={0.032} smoothness={3}>
          <meshStandardMaterial
            color={hovered === 'book' ? '#E5C07B' : '#9B7C44'}
            emissive={hovered === 'book' ? '#8C6A2E' : '#000000'}
            emissiveIntensity={hovered === 'book' ? 0.3 : 0}
            metalness={0.68}
            roughness={0.3}
          />
        </RoundedBox>
        <mesh position={[0.04, 0.083, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.42, 0.793]} />
          <meshStandardMaterial map={kidsTex} roughness={0.34} metalness={0.04} />
        </mesh>
      </group>

      <ContactShadows
        position={[0, 0.106, 0]}
        opacity={day ? 0.4 : 0.58}
        scale={13}
        blur={1.5}
        far={2.6}
        color={day ? '#2A2018' : '#030407'}
      />
    </group>
  );
}

export function CommandDeckScene3D({
  onSelect,
  reducedMotion,
}: CommandDeckScene3DProps) {
  const orbitRef = useRef<OrbitState>({
    angle: -0.34,
    pitch: 0.52,
    vAngle: 0,
    vPitch: 0,
    dragging: false,
  });
  const invalidateRef = useRef<() => void>(() => undefined);
  const dragged = useRef(false);
  const day = useTheme().theme === 'day';
  const lastPtr = useRef<{ x: number; y: number } | null>(null);

  const isCompactViewport = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <div
      className="h-full w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
      onPointerDown={(e) => {
        lastPtr.current = { x: e.clientX, y: e.clientY };
        dragged.current = false;
        orbitRef.current.dragging = true;
        orbitRef.current.vAngle = 0;
        orbitRef.current.vPitch = 0;
      }}
      onPointerMove={(e) => {
        const last = lastPtr.current;
        if (!last) return;
        const dx = e.clientX - last.x;
        const dy = e.clientY - last.y;
        if (Math.abs(dx) + Math.abs(dy) > 3) dragged.current = true;
        const stepAngle = -dx * 0.0068;
        const stepPitch = dy * 0.0038;
        orbitRef.current.angle += stepAngle;
        orbitRef.current.pitch = Math.max(0.28, Math.min(0.86, orbitRef.current.pitch + stepPitch));
        orbitRef.current.vAngle = stepAngle * 0.78;
        orbitRef.current.vPitch = stepPitch * 0.78;
        lastPtr.current = { x: e.clientX, y: e.clientY };
        invalidateRef.current();
      }}
      onPointerUp={() => {
        lastPtr.current = null;
        orbitRef.current.dragging = false;
      }}
      onPointerCancel={() => {
        lastPtr.current = null;
        orbitRef.current.dragging = false;
      }}
    >
      <Canvas
        dpr={isCompactViewport ? [1, 1.35] : [1, 1.75]}
        camera={{ position: [-2.35, 3.8, 6.6], fov: 35 }}
        frameloop="demand"
        onCreated={(state) => {
          invalidateRef.current = state.invalidate;
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
      >
        <ambientLight intensity={day ? 1.1 : 0.44} />
        <directionalLight position={[5, 8.5, 5]} intensity={day ? 2.6 : 1.75} color={day ? '#F4F8FF' : '#FFF3DC'} />
        <directionalLight position={[-6, 4.5, -4]} intensity={0.78} color="#8BAAD6" />
        <pointLight position={[0, 2.8, 1.4]} intensity={0.85} color="#D6B16B" />

        <StudioEnvironment />

        <Suspense fallback={null}>
          <StudioDeskWorld
            orbitRef={orbitRef}
            onSelect={(id) => {
              // Letting go of a drag over an object must not open it.
              if (!dragged.current) onSelect(id);
            }}
            reducedMotion={reducedMotion}
          />
        </Suspense>

        <StudioPostFX enabled={!reducedMotion} vignette />
      </Canvas>
    </div>
  );
}
