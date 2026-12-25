/** Adjustments for screens that are taller than wide. */
interface PortraitFraming {
  /** Steps the camera back, in metres, so wide subjects fit without a fisheye lens. */
  back: number;
  minHFov: number;
  /** Share of the screen height the panel covers in this scene. */
  panel: number;
}

export interface StudioCameraPose {
  yaw: number;
  pitch: number;
  fov: number;
  /** Narrowest horizontal field of view, in degrees, that still shows the whole subject. */
  minHFov: number;
  portrait: PortraitFraming;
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
  minHFov: number;
  portrait: PortraitFraming;
  pos: [number, number, number];
}

const DESK = { back: 1.2, minHFov: 39, panel: 0.3 };
const DRAWER = { back: 0, minHFov: 40, panel: 0.38 };
const LICENSE = { back: 0, minHFov: 36, panel: 0.52 };
const FAQ = { back: 0.1, minHFov: 42, panel: 0.52 };
const VAULT = { back: 0.7, minHFov: 45, panel: 0.4 };

const KEYFRAMES: Keyframe[] = [
  { t: 0.0, yaw: 0, pitch: -9, fov: 54, minHFov: 68, portrait: DESK, pos: [0, 1.18, 0.96] },
  { t: 0.12, yaw: 0, pitch: -11, fov: 49, minHFov: 68, portrait: DESK, pos: [0, 1.15, 0.86] },
  { t: 0.24, yaw: 31, pitch: -31, fov: 50, minHFov: 42, portrait: DRAWER, pos: [0.2, 1.12, 0.9] },
  { t: 0.38, yaw: 33, pitch: -32, fov: 45, minHFov: 42, portrait: DRAWER, pos: [0.25, 1.16, 0.96] },
  { t: 0.5, yaw: -60, pitch: -15, fov: 42, minHFov: 38, portrait: LICENSE, pos: [-0.25, 1.2, 0.88] },
  { t: 0.62, yaw: -62, pitch: -17, fov: 33, minHFov: 36, portrait: LICENSE, pos: [-0.3, 1.24, 0.85] },
  { t: 0.74, yaw: 57, pitch: -1, fov: 49, minHFov: 48, portrait: FAQ, pos: [0.25, 1.2, 0.88] },
  { t: 0.84, yaw: 58, pitch: -1, fov: 41, minHFov: 46, portrait: FAQ, pos: [0.3, 1.2, 0.85] },
  { t: 0.91, yaw: 0, pitch: 8, fov: 48, minHFov: 48, portrait: VAULT, pos: [0, 1.48, 0.42] },
  { t: 1.0, yaw: 0, pitch: 1, fov: 38, minHFov: 58, portrait: VAULT, pos: [0, 1.68, -0.95] },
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
    minHFov: lerp(a.minHFov, b.minHFov, ease),
    portrait: {
      back: lerp(a.portrait.back, b.portrait.back, ease),
      minHFov: lerp(a.portrait.minHFov, b.portrait.minHFov, ease),
      panel: lerp(a.portrait.panel, b.portrait.panel, ease),
    },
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

/** Width from which the text panel sits beside the scene; keep in step with .room-panel in app.css. */
const SIDE_PANEL_MIN_WIDTH = 860;
const MAX_VERTICAL_FOV = 88;

/** Header and place buttons above the scene on narrow screens. */
const TOP_BAR_HEIGHT = 112;
const SIDE_PANEL_SPACE = 432;

export interface StudioFraming {
  fov: number;
  back: number;
  /** How far the picture moves so the subject sits in the part the panel leaves free, in pixels. */
  shiftX: number;
  shiftY: number;
}

/** `panelSide` is where text currently covers the scene on wide screens. */
export function frameForViewport(
  pose: StudioCameraPose,
  width: number,
  height: number,
  panelSide: 'left' | 'right' = 'left'
): StudioFraming {
  const rad = Math.PI / 180;
  const beside = width >= SIDE_PANEL_MIN_WIDTH;
  const portrait = height > width;
  // With the panel beside the scene, only the remaining width can show the subject.
  const freeWidth = beside ? width - SIDE_PANEL_SPACE : width;
  const hFov = portrait ? pose.portrait.minHFov : pose.minHFov;
  const needed = (2 * Math.atan(Math.tan((hFov / 2) * rad) * (height / freeWidth))) / rad;
  return {
    fov: Math.min(MAX_VERTICAL_FOV, Math.max(pose.fov, needed)),
    back: portrait ? pose.portrait.back : 0,
    shiftX: beside ? (SIDE_PANEL_SPACE / 2) * (panelSide === 'left' ? 1 : -1) : 0,
    shiftY: beside ? 0 : -(height * pose.portrait.panel - TOP_BAR_HEIGHT) / 2,
  };
}
