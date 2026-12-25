import type { ThreeElements } from '@react-three/fiber';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

type Size = [width: number, height: number, depth: number];

const geometries = new Map<string, RoundedBoxGeometry>();

/** Equal boxes share one geometry. */
function roundedGeometry(size: Size, radius: number, smoothness: number): RoundedBoxGeometry {
  const key = [...size, radius, smoothness].join();
  let geometry = geometries.get(key);
  if (!geometry) {
    geometry = new RoundedBoxGeometry(...size, smoothness, radius);
    geometries.set(key, geometry);
  }
  return geometry;
}

type RoundedBoxProps = Omit<ThreeElements['mesh'], 'args' | 'geometry'> & {
  args: Size;
  radius?: number;
  smoothness?: number;
};

/** Stands in for drei's RoundedBox, whose normal calculation took most of the start-up time on phones. */
export function RoundedBox({ args, radius = 0.05, smoothness = 2, ...mesh }: RoundedBoxProps) {
  return <mesh geometry={roundedGeometry(args, radius, smoothness)} {...mesh} />;
}
