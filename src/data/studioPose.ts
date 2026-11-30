export interface StudioCameraPose {
  yaw: number;
  pitch: number;
  fov: number;
  pos: [number, number, number];
  scene: number;
  p: number;
  drawer: number;
  rise: number;
}

interface Keyframe {
  t: number;
  yaw: number;
  pitch: number;
  fov: number;
  pos: [number, number, number];
}

const KEYFRAMES: Keyframe[] = [
  { t: 0.0, yaw: 0, pitch: -9, fov: 54, pos: [0, 1.18, 0.96] },
  { t: 0.12, yaw: 0, pitch: -11, fov: 49, pos: [0, 1.15, 0.86] },
  { t: 0.24, yaw: 31, pitch: -35, fov: 50, pos: [0.2, 1.1, 0.9] },
  { t: 0.38, yaw: 33, pitch: -37, fov: 45, pos: [0.25, 1.07, 0.88] },
  { t: 0.5, yaw: -60, pitch: -15, fov: 49, pos: [-0.25, 1.16, 0.88] },
  { t: 0.62, yaw: -62, pitch: -16, fov: 43, pos: [-0.3, 1.15, 0.85] },
  { t: 0.74, yaw: 57, pitch: -1, fov: 49, pos: [0.25, 1.2, 0.88] },
  { t: 0.84, yaw: 58, pitch: -1, fov: 43, pos: [0.3, 1.2, 0.85] },
  { t: 0.91, yaw: 0, pitch: 8, fov: 48, pos: [0, 1.48, 0.42] },
  { t: 1.0, yaw: 0, pitch: 1, fov: 36, pos: [0, 1.68, -1.25] },
];

export const STUDIO_SCENE_STOPS: readonly number[] = [0, 0.3, 0.56, 0.8, 0.985];

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smoothstep = (e0: number, e1: number, x: number) => {
  const t = clamp((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

export function evaluateStudioPose(rawP: number): StudioCameraPose {
  const p = clamp(rawP);
  let idx = KEYFRAMES.length - 2;
  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    if (p < KEYFRAMES[i + 1].t) {
      idx = i;
      break;
    }
  }
  const a = KEYFRAMES[idx];
  const b = KEYFRAMES[idx + 1];
  const u = clamp((p - a.t) / (b.t - a.t));
  const ease = u * u * u * (u * (6 * u - 15) + 10);

  let scene = 0;
  const thresholds = [0, 0.21, 0.47, 0.71, 0.9];
  thresholds.forEach((th, i) => {
    if (p >= th - 1e-6) scene = i;
  });

  return {
    yaw: lerp(a.yaw, b.yaw, ease),
    pitch: lerp(a.pitch, b.pitch, ease),
    fov: lerp(a.fov, b.fov, ease),
    pos: [
      lerp(a.pos[0], b.pos[0], ease),
      lerp(a.pos[1], b.pos[1], ease),
      lerp(a.pos[2], b.pos[2], ease),
    ],
    scene,
    p,
    drawer: smoothstep(0.16, 0.25, p) * (1 - smoothstep(0.42, 0.5, p)),
    rise: smoothstep(0.2, 0.31, p) * (1 - smoothstep(0.42, 0.49, p)),
  };
}
