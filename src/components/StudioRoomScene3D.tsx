import { Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { RoundedBox, useTexture } from '@react-three/drei';
import { easing } from 'maath';
import * as THREE from 'three';
import {
  COPY,
  LICENSE_MATRIX_ROWS,
  PRODUCTS,
  type Lang,
  type LicenseTier,
} from '../data/content';
import type { StudioCameraPose } from '../data/studioPose';
import { StudioEnvironment, StudioPostFX } from './StudioStage3D';

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

// ---------- High-DPI Procedural Texture Builders ----------

function makeCanvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function configureTexture(tex: THREE.Texture, maxAniso: number) {
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
}

function makeNoiseTexture(
  w: number,
  h: number,
  rgb: [number, number, number],
  amp: number,
  seed: number,
  maxAniso: number
) {
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(w, h);
  let s = seed >>> 0;
  for (let i = 0; i < w * h; i++) {
    s = (1664525 * s + 0x3c6ef35f) >>> 0;
    const n = (((s >>> 8) & 255) / 255 - 0.5) * amp;
    img.data[i * 4] = clamp(rgb[0] + n, 0, 255);
    img.data[i * 4 + 1] = clamp(rgb[1] + n, 0, 255);
    img.data[i * 4 + 2] = clamp(rgb[2] + n, 0, 255);
    img.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  configureTexture(tex, maxAniso);
  return tex;
}

function makeWoodTexture(
  w: number,
  h: number,
  topHex: string,
  botHex: string,
  seed: number,
  maxAniso: number,
  planks = 0
) {
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d')!;
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, topHex);
  g.addColorStop(1, botHex);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  let s = seed >>> 0;
  const rnd = () => {
    s = (1664525 * s + 0x3c6ef35f) >>> 0;
    return s / 0x100000000;
  };

  for (let i = 0; i < h / 2.2; i++) {
    const y = rnd() * h;
    const amp = 2 + 7 * rnd();
    const freq = 0.004 + 0.009 * rnd();
    const phase = 6 * rnd();
    ctx.strokeStyle = `rgba(${rnd() > 0.5 ? '255,230,198' : '0,0,0'},${0.025 + 0.048 * rnd()})`;
    ctx.lineWidth = 0.6 + 1.5 * rnd();
    ctx.beginPath();
    for (let x = 0; x <= w; x += 16) {
      ctx.lineTo(x, y + Math.sin(x * freq + phase) * amp);
    }
    ctx.stroke();
  }

  if (planks > 0) {
    const pw = w / planks;
    let ps = (seed + 7) >>> 0;
    for (let i = 0; i < planks; i++) {
      ps = (1664525 * ps + 0x3c6ef35f) >>> 0;
      ctx.fillStyle = `rgba(${ps & 1 ? '255,220,180' : '0,0,0'},${0.028 + ((ps >>> 8) & 15) / 420})`;
      ctx.fillRect(i * pw, 0, pw, h);
      ctx.fillStyle = 'rgba(0,0,0,0.42)';
      ctx.fillRect(i * pw, 0, 2, h);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  configureTexture(tex, maxAniso);
  return tex;
}

function makeJournalCoverTexture(maxAniso: number) {
  const c = makeCanvas(512, 704);
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#EDE4D1';
  ctx.fillRect(0, 0, 512, 704);
  ctx.fillStyle = 'rgba(120, 102, 74, 0.05)';
  for (let y = 0; y < 704; y += 6) ctx.fillRect(0, y, 512, 1);
  ctx.fillStyle = '#D6B16B';
  ctx.fillRect(398, 0, 24, 704);
  ctx.fillStyle = 'rgba(255,244,216,0.45)';
  ctx.fillRect(398, 0, 3, 704);
  ctx.fillStyle = '#6E5A38';
  ctx.font = '700 32px Georgia, serif';
  ctx.fillText('YERSOLID', 48, 108);
  ctx.fillText('STUDIO', 48, 148);
  ctx.fillStyle = '#998258';
  ctx.font = '600 16px sans-serif';
  ctx.fillText('CANVA JOURNALS VAULT', 48, 636);
  const tex = new THREE.CanvasTexture(c);
  configureTexture(tex, maxAniso);
  return tex;
}

/**
 * Vector-crisp 1024x1024 HD Gallery Wall Medallion matching the official Yersolid Studio
 * faceted isometric gold Y-hexagon emblem (replaces low-res 140x140 JPEG upscaling on the 3D wall).
 */
function makeHdMonogramTexture(maxAniso: number) {
  const size = 1024;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d')!;

  // Deep obsidian brushed medallion ground
  const bg = ctx.createRadialGradient(size * 0.5, size * 0.34, 40, size * 0.5, size * 0.5, size * 0.54);
  bg.addColorStop(0, '#222734');
  bg.addColorStop(0.55, '#141822');
  bg.addColorStop(1, '#0B0E15');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Subtle concentric hairline inlay
  ctx.strokeStyle = 'rgba(214, 177, 107, 0.16)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size * 0.455, 0, Math.PI * 2);
  ctx.stroke();

  const drawPoly = (pts: [number, number][], fill: string | CanvasGradient) => {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  };

  const cx = 512;
  const cy = 435;
  const s = 1.04;
  const p = (x: number, y: number): [number, number] => [cx + x * s, cy + y * s];

  const goldBright = ctx.createLinearGradient(cx - 180, cy - 220, cx + 210, cy + 200);
  goldBright.addColorStop(0, '#FFF2D2');
  goldBright.addColorStop(0.45, '#ECCB8B');
  goldBright.addColorStop(1, '#C99E54');

  const goldMid = ctx.createLinearGradient(cx - 200, cy - 180, cx + 180, cy + 210);
  goldMid.addColorStop(0, '#DFBA74');
  goldMid.addColorStop(1, '#A47D3B');

  const goldShade = '#8B6830';

  // Top chevron crown (left & right beveled facets)
  drawPoly([p(0, -206), p(0, -158), p(-80, -110), p(-104, -144)], goldBright);
  drawPoly([p(0, -206), p(104, -144), p(80, -110), p(0, -158)], goldMid);

  // Outer left C-bracket (vertical + bottom-left slope)
  drawPoly([p(-192, -96), p(-150, -72), p(-150, 96), p(-192, 120)], goldMid);
  drawPoly([p(-192, 120), p(-150, 96), p(-48, 155), p(-48, 203)], goldShade);

  // Outer right C-bracket (vertical + bottom-right slope)
  drawPoly([p(192, -96), p(192, 120), p(150, 96), p(150, -72)], goldBright);
  drawPoly([p(192, 120), p(48, 203), p(48, 155), p(150, 96)], goldMid);

  // Central sculpted Y — left arm, right arm, and split vertical stem
  drawPoly([p(-166, -114), p(-116, -142), p(0, 6), p(0, 62)], goldMid);
  drawPoly([p(-166, -114), p(-140, -128), p(0, 34), p(0, 62)], goldShade);

  drawPoly([p(166, -114), p(0, 62), p(0, 6), p(116, -142)], goldBright);
  drawPoly([p(166, -114), p(140, -99), p(0, 62), p(0, 34)], goldMid);

  // Stem left & right bevels meeting at lower hex point
  drawPoly([p(-32, 34), p(0, 56), p(0, 214), p(-32, 194)], goldMid);
  drawPoly([p(0, 56), p(32, 34), p(32, 194), p(0, 214)], goldBright);

  // Crisp studio wordmark
  ctx.fillStyle = '#F5F1E8';
  ctx.textAlign = 'center';
  ctx.font = '700 58px "Figtree", "Segoe UI", sans-serif';
  const wordmark = 'YERSOLID STUDIO';
  // Manual clean letter-spacing for razor-sharp kerning
  const letters = wordmark.split('');
  const tracking = 7;
  const totalWidth =
    letters.reduce((acc, ch) => acc + ctx.measureText(ch).width, 0) +
    tracking * (letters.length - 1);
  let cursorX = size / 2 - totalWidth / 2;
  ctx.textAlign = 'left';
  for (const ch of letters) {
    ctx.fillText(ch, cursorX, 766);
    cursorX += ctx.measureText(ch).width + tracking;
  }

  const tex = new THREE.CanvasTexture(c);
  configureTexture(tex, maxAniso);
  return tex;
}

function fitText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxW: number,
  startPx: number,
  family: string,
  weight = '500'
) {
  let px = startPx;
  do {
    ctx.font = `${weight} ${px}px ${family}`;
    px -= 1;
  } while (ctx.measureText(text).width > maxW && px > 12);
}

function paintLicenseLedger(
  canvas: HTMLCanvasElement,
  lang: Lang,
  activeTier: LicenseTier['id']
) {
  const ctx = canvas.getContext('2d')!;
  const dict = COPY[lang];
  ctx.fillStyle = '#D5CBB6';
  ctx.fillRect(0, 0, 1400, 980);

  ctx.strokeStyle = '#9D8F74';
  ctx.lineWidth = 3.5;
  ctx.strokeRect(28, 28, 1344, 924);

  const tierOrder: LicenseTier['id'][] = ['personal', 'commercial', 'plr'];
  const activeIdx = tierOrder.indexOf(activeTier);
  const colCenters = [886, 1068, 1250];
  if (activeIdx >= 0) {
    ctx.fillStyle = 'rgba(184, 137, 52, 0.24)';
    ctx.fillRect(colCenters[activeIdx] - 84, 146, 168, 760);
  }

  ctx.fillStyle = '#12100C';
  ctx.font = '700 68px Georgia, serif';
  ctx.fillText(dict.studioRoom.ledgerTitle, 64, 118);

  const colNames =
    lang === 'id' ? ['PERSONAL', 'KOMERSIAL', 'PLR / MRR'] : ['PERSONAL', 'COMMERCIAL', 'PLR / MRR'];
  ctx.textAlign = 'center';
  colNames.forEach((label, idx) => {
    ctx.fillStyle = idx === activeIdx ? '#61410C' : '#4E4332';
    ctx.font = '700 26px sans-serif';
    ctx.fillText(label, colCenters[idx], 198);
  });
  ctx.textAlign = 'left';

  ctx.strokeStyle = '#94866B';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(64, 228);
  ctx.lineTo(1336, 228);
  ctx.stroke();

  LICENSE_MATRIX_ROWS.forEach((row, idx) => {
    const y = 324 + idx * 98;
    const cap = row.capability[lang];
    ctx.fillStyle = '#14120E';
    fitText(ctx, cap, 710, 33, 'sans-serif', '600');
    ctx.fillText(cap, 64, y);

    const vals = [row.personal, row.commercial, row.plr];
    vals.forEach((ok, colIdx) => {
      const cx = colCenters[colIdx];
      if (ok) {
        ctx.fillStyle = colIdx === activeIdx ? '#8E6216' : '#1E6F4E';
        ctx.beginPath();
        ctx.arc(cx, y - 10, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F7F3E9';
        ctx.lineWidth = 3.8;
        ctx.beginPath();
        ctx.moveTo(cx - 6, y - 10);
        ctx.lineTo(cx - 1, y - 5);
        ctx.lineTo(cx + 7, y - 15);
        ctx.stroke();
      } else {
        ctx.fillStyle = '#8F836C';
        ctx.fillRect(cx - 12, y - 12, 24, 4);
      }
    });

    ctx.strokeStyle = '#B8AC94';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(64, y + 38);
    ctx.lineTo(1336, y + 38);
    ctx.stroke();
  });
}

function paintBrassPlaque(canvas: HTMLCanvasElement, label: string, active: boolean) {
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 256, 128);
  if (active) {
    grad.addColorStop(0, '#F2DDB0');
    grad.addColorStop(1, '#CFA455');
  } else {
    grad.addColorStop(0, '#C5A05E');
    grad.addColorStop(1, '#98763C');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = active ? '#FFF5DD' : '#73582B';
  ctx.lineWidth = 5;
  ctx.strokeRect(8, 8, 240, 112);

  ctx.fillStyle = '#1B1306';
  ctx.textAlign = 'center';
  fitText(ctx, label.toUpperCase(), 210, 32, 'sans-serif', '700');
  ctx.fillText(label.toUpperCase(), 128, 76);
  ctx.textAlign = 'left';
}

function paintFaqCard(
  canvas: HTMLCanvasElement,
  index: number,
  question: string,
  paperHex: string,
  active: boolean,
  tapHint: string
) {
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = paperHex;
  ctx.fillRect(0, 0, 384, 384);

  ctx.strokeStyle = active ? '#A67824' : '#B3A486';
  ctx.lineWidth = active ? 12 : 4;
  ctx.strokeRect(6, 6, 372, 372);

  ctx.fillStyle = active ? '#B88428' : '#705422';
  ctx.beginPath();
  ctx.arc(192, 30, 10, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#57462B';
  ctx.font = '700 22px sans-serif';
  ctx.fillText(`0${index + 1}`, 28, 60);

  // Balanced wrapping with guaranteed clearance above bottom hint
  ctx.fillStyle = '#12100C';
  ctx.font = '700 28px Georgia, serif';
  const words = question.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > 324 && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);

  const lineHeight = lines.length >= 5 ? 36 : 40;
  let y = 108;
  lines.slice(0, 5).forEach((l) => {
    ctx.fillText(l, 28, y);
    y += lineHeight;
  });

  ctx.fillStyle = '#6B5020';
  ctx.font = '700 20px sans-serif';
  ctx.fillText(tapHint, 28, 348);
}

// ---------- Deduplicated Cached Studio Image Textures ----------

const STUDIO_TEXTURE_URLS = Array.from(
  new Set([
    '/assets/previews/notion-dashboard.jpg',
    '/assets/previews/finance-dashboard.jpg',
    ...PRODUCTS.map((p) => p.cover),
  ])
);

function TexturedPlane({
  url,
  args,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  emissiveColor = '#FFFFFF',
  emissiveIntensity = 0.25,
  color = '#FFFFFF',
  roughness = 0.3,
}: {
  url: string;
  args: [number, number];
  position?: [number, number, number];
  rotation?: [number, number, number];
  emissiveColor?: string;
  emissiveIntensity?: number;
  color?: string;
  roughness?: number;
}) {
  const { gl } = useThree();
  const tex = useTexture(url);
  useEffect(() => {
    configureTexture(tex, Math.min(8, gl.capabilities.getMaxAnisotropy()));
  }, [tex, gl]);
  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={args} />
      <meshStandardMaterial
        map={tex}
        color={color}
        emissive={emissiveColor}
        emissiveMap={tex}
        emissiveIntensity={emissiveIntensity}
        roughness={roughness}
      />
    </mesh>
  );
}

STUDIO_TEXTURE_URLS.forEach((url) => useTexture.preload(url));

// ---------- Deterministic Bookcase Volumes ----------

const BOOK_PALETTE = ['#2E3D5C', '#6E5038', '#2F4634', '#695C46', '#7A6D57', '#3F4A3E', '#4F352E'];

function buildBookcaseLayout() {
  let seed = 42;
  const rnd = () => {
    seed = (1664525 * seed + 0x3c6ef35f) >>> 0;
    return seed / 0x100000000;
  };
  const books: { pos: [number, number, number]; size: [number, number, number]; color: string }[] = [];
  for (const side of [-1, 1]) {
    for (const shelfY of [1.0, 1.55, 2.1]) {
      let x = side * 2.2 - 0.88;
      while (x < side * 2.2 + 0.84) {
        const bw = 0.032 + 0.034 * rnd();
        const bh = 0.19 + 0.17 * rnd();
        books.push({
          pos: [x + bw / 2, shelfY + 0.02 + bh / 2, -3.21],
          size: [bw, bh, 0.22],
          color: BOOK_PALETTE[Math.floor(rnd() * BOOK_PALETTE.length)],
        });
        x += bw + 0.005;
      }
    }
  }
  return books;
}

const BOOK_VOLUMES = buildBookcaseLayout();

// Balanced 2x3 gallery layout holding ALL 6 Studio FAQs cleanly on the slate easel
const FAQ_PIN_LAYOUT: { pos: [number, number, number]; rotZ: number; paper: string }[] = [
  { pos: [-0.3, 1.29, 0.028], rotZ: 0.045, paper: '#D6CCB5' },
  { pos: [0.0, 1.31, 0.028], rotZ: -0.03, paper: '#CBB994' },
  { pos: [0.3, 1.28, 0.028], rotZ: 0.04, paper: '#D3C4A4' },
  { pos: [-0.3, 1.0, 0.028], rotZ: -0.035, paper: '#CBB994' },
  { pos: [0.0, 1.01, 0.028], rotZ: 0.03, paper: '#D6CCB5' },
  { pos: [0.3, 0.99, 0.028], rotZ: -0.045, paper: '#D3C4A4' },
];

// ---------- Inner 3D Room Scene ----------

interface StudioRoomInnerProps {
  poseRef: MutableRefObject<StudioCameraPose>;
  pointerRef: MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  lang: Lang;
  selectedLicense: LicenseTier['id'];
  selectedFaq: number | null;
  onSelectProduct: (slug: string) => void;
  onSelectLicense: (tier: LicenseTier['id']) => void;
  onSelectFaq: (idx: number) => void;
  onHoverInteractive: (hovering: boolean) => void;
}

function StudioRoomInner({
  poseRef,
  pointerRef,
  reducedMotion,
  lang,
  selectedLicense,
  selectedFaq,
  onSelectProduct,
  onSelectLicense,
  onSelectFaq,
  onHoverInteractive,
}: StudioRoomInnerProps) {
  const { camera, gl } = useThree();
  const maxAniso = useMemo(() => Math.min(8, gl.capabilities.getMaxAnisotropy()), [gl]);

  const drawerRef = useRef<THREE.Group>(null);
  const cardRefs = useRef<(THREE.Group | null)[]>([]);
  const cardHoverState = useRef<number[]>(PRODUCTS.map(() => 0));
  const faqRefs = useRef<(THREE.Group | null)[]>([]);
  const deskHoverRefs = useRef<Record<string, THREE.Group | null>>({});

  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [hoveredDesk, setHoveredDesk] = useState<string | null>(null);
  const [hoveredFaq, setHoveredFaq] = useState<number | null>(null);

  // Calibrated tactile studio surfaces + 1024px HD wall medallion
  const staticTextures = useMemo(() => {
    return {
      wall: makeNoiseTexture(256, 256, [22, 30, 46], 12, 11, maxAniso),
      floor: makeWoodTexture(512, 512, '#3B2B20', '#241912', 9, maxAniso, 14),
      walnutTop: makeWoodTexture(512, 256, '#594230', '#36261A', 3, maxAniso, 0),
      walnutDark: makeWoodTexture(256, 256, '#412F22', '#261A11', 6, maxAniso, 0),
      leatherMat: makeNoiseTexture(128, 128, [18, 22, 32], 9, 4, maxAniso),
      feltLiner: makeNoiseTexture(128, 128, [18, 28, 52], 10, 8, maxAniso),
      slateBoard: makeNoiseTexture(128, 128, [36, 44, 62], 16, 2, maxAniso),
      journalCover: makeJournalCoverTexture(maxAniso),
      hdMonogram: makeHdMonogramTexture(maxAniso),
    };
  }, [maxAniso]);

  // Dynamic bilingual HD canvases (1400x980 Ledger + 3 Brass Plaques + 6 FAQ Notes)
  const dynamicTextures = useMemo(() => {
    const ledgerCanvas = makeCanvas(1400, 980);
    const ledgerTex = new THREE.CanvasTexture(ledgerCanvas);
    configureTexture(ledgerTex, maxAniso);

    const plaqueCanvases = [0, 1, 2].map(() => makeCanvas(256, 128));
    const plaqueTex = plaqueCanvases.map((c) => {
      const t = new THREE.CanvasTexture(c);
      configureTexture(t, maxAniso);
      return t;
    });

    const faqCanvases = [0, 1, 2, 3, 4, 5].map(() => makeCanvas(384, 384));
    const faqTex = faqCanvases.map((c) => {
      const t = new THREE.CanvasTexture(c);
      configureTexture(t, maxAniso);
      return t;
    });

    return { ledgerCanvas, ledgerTex, plaqueCanvases, plaqueTex, faqCanvases, faqTex };
  }, [maxAniso]);

  useEffect(() => {
    return () => {
      Object.values(staticTextures).forEach((t) => t.dispose());
      dynamicTextures.ledgerTex.dispose();
      dynamicTextures.plaqueTex.forEach((t) => t.dispose());
      dynamicTextures.faqTex.forEach((t) => t.dispose());
    };
  }, [staticTextures, dynamicTextures]);

  useEffect(() => {
    paintLicenseLedger(dynamicTextures.ledgerCanvas, lang, selectedLicense);
    dynamicTextures.ledgerTex.needsUpdate = true;

    const tierLabels =
      lang === 'id' ? ['Personal', 'Komersial', 'PLR / MRR'] : ['Personal', 'Commercial', 'PLR / MRR'];
    const tierIds: LicenseTier['id'][] = ['personal', 'commercial', 'plr'];
    tierLabels.forEach((label, idx) => {
      paintBrassPlaque(dynamicTextures.plaqueCanvases[idx], label, selectedLicense === tierIds[idx]);
      dynamicTextures.plaqueTex[idx].needsUpdate = true;
    });

    const faqItems = COPY[lang].faq.items.slice(0, 6);
    const tapHint = lang === 'id' ? 'Klik untuk baca ->' : 'Click to read ->';
    faqItems.forEach((item, idx) => {
      paintFaqCard(
        dynamicTextures.faqCanvases[idx],
        idx,
        item.q,
        FAQ_PIN_LAYOUT[idx].paper,
        selectedFaq === idx,
        tapHint
      );
      dynamicTextures.faqTex[idx].needsUpdate = true;
    });
  }, [lang, selectedLicense, selectedFaq, dynamicTextures]);

  const lookTarget = useMemo(() => new THREE.Vector3(), []);
  const smoothPointer = useRef({ x: 0, y: 0 });

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const pose = poseRef.current;

    const pTargetX = reducedMotion ? 0 : pointerRef.current.x;
    const pTargetY = reducedMotion ? 0 : pointerRef.current.y;
    smoothPointer.current.x += (pTargetX - smoothPointer.current.x) * Math.min(1, delta * 5);
    smoothPointer.current.y += (pTargetY - smoothPointer.current.y) * Math.min(1, delta * 5);

    const breathe = reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 0.9) * 0.002;
    const px = pose.pos[0];
    const py = pose.pos[1] + breathe;
    const pz = pose.pos[2];

    const yawRad = THREE.MathUtils.degToRad(pose.yaw + smoothPointer.current.x * 2.0);
    const pitchRad = THREE.MathUtils.degToRad(pose.pitch - smoothPointer.current.y * 1.1);

    const persp = camera as THREE.PerspectiveCamera;
    if (Math.abs(persp.fov - pose.fov) > 0.02) {
      persp.fov = pose.fov;
      persp.updateProjectionMatrix();
    }

    camera.position.set(px, py, pz);
    lookTarget.set(
      px + Math.sin(yawRad) * Math.cos(pitchRad),
      py + Math.sin(pitchRad),
      pz - Math.cos(yawRad) * Math.cos(pitchRad)
    );
    camera.lookAt(lookTarget);

    if (drawerRef.current) {
      drawerRef.current.position.z = 0.44 * pose.drawer;
    }

    PRODUCTS.forEach((product, idx) => {
      const grp = cardRefs.current[idx];
      if (!grp) return;
      const isHov = hoveredCard === product.slug && pose.drawer > 0.4 ? 1 : 0;
      const cur =
        cardHoverState.current[idx] +
        (isHov - cardHoverState.current[idx]) * Math.min(1, delta * 11);
      cardHoverState.current[idx] = cur;
      grp.position.set(
        0,
        0.555 + 0.062 * pose.rise + idx * (0.007 + 0.031 * pose.rise) + 0.036 * cur,
        -0.11 - idx * (0.028 + 0.024 * pose.rise) + 0.05 * cur
      );
      grp.rotation.set(-0.24 + cur * 0.08, -0.22 * pose.rise, 0);
    });

    Object.entries(deskHoverRefs.current).forEach(([key, grp]) => {
      if (!grp) return;
      const targetY = hoveredDesk === key ? 0.018 : 0;
      easing.damp(grp.position, 'y', targetY, 0.14, delta);
    });

    faqRefs.current.forEach((grp, idx) => {
      if (!grp) return;
      const targetZ = selectedFaq === idx ? 0.066 : hoveredFaq === idx ? 0.046 : 0.028;
      easing.damp(grp.position, 'z', targetZ, 0.14, delta);
    });
  });

  const handleOver = (e: ThreeEvent<PointerEvent>, onEnter: () => void) => {
    e.stopPropagation();
    onEnter();
    onHoverInteractive(true);
  };

  const handleOut = (onLeave: () => void) => {
    onLeave();
    onHoverInteractive(false);
  };

  return (
    <group>
      {/* ==================== ARCHITECTURAL ROOM ENVELOPE ==================== */}
      <group>
        <mesh position={[0, 0, -1.2]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[9, 9]} />
          <meshStandardMaterial map={staticTextures.floor} roughness={0.66} metalness={0.05} />
        </mesh>
        <mesh position={[0, 1.7, -3.4]}>
          <planeGeometry args={[9, 3.4]} />
          <meshStandardMaterial map={staticTextures.wall} roughness={0.85} metalness={0.04} />
        </mesh>
        <mesh position={[-3.4, 1.7, -1]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[9, 3.4]} />
          <meshStandardMaterial map={staticTextures.wall} color="#C4CCE0" roughness={0.86} />
        </mesh>
        <mesh position={[3.4, 1.7, -1]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[9, 3.4]} />
          <meshStandardMaterial map={staticTextures.wall} color="#C4CCE0" roughness={0.86} />
        </mesh>
        <mesh position={[0, 3.4, -1.2]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[9, 9]} />
          <meshStandardMaterial color="#141A28" roughness={0.92} />
        </mesh>
        <mesh position={[0, 0.06, -3.38]}>
          <boxGeometry args={[6.8, 0.12, 0.04]} />
          <meshStandardMaterial map={staticTextures.walnutDark} roughness={0.65} />
        </mesh>
      </group>

      {/* ==================== TWIN BUILT-IN BOOKCASES ==================== */}
      <group>
        {[-1, 1].map((side) =>
          [1.0, 1.55, 2.1].map((sy) => (
            <mesh key={`shelf-${side}-${sy}`} position={[side * 2.2, sy, -3.22]}>
              <boxGeometry args={[1.92, 0.04, 0.34]} />
              <meshStandardMaterial map={staticTextures.walnutDark} roughness={0.56} />
            </mesh>
          ))
        )}
        {BOOK_VOLUMES.map((b, i) => (
          <mesh key={`book-${i}`} position={b.pos}>
            <boxGeometry args={b.size} />
            <meshStandardMaterial color={b.color} roughness={0.76} metalness={0.04} />
          </mesh>
        ))}
      </group>

      {/* ==================== BACK GALLERY WALL HD MONOGRAM & CREDENZA ==================== */}
      <group>
        <RoundedBox args={[1.34, 0.9, 0.045]} radius={0.01} position={[0, 1.72, -3.355]}>
          <meshStandardMaterial color="#D6B16B" metalness={0.85} roughness={0.26} />
        </RoundedBox>
        <mesh position={[0, 1.72, -3.34]}>
          <boxGeometry args={[1.22, 0.78, 0.04]} />
          <meshStandardMaterial color="#090D16" roughness={0.8} />
        </mesh>
        {/* Vector-Crisp 1024px HD Circular Monogram Medallion */}
        <group position={[0, 1.72, -3.314]}>
          <mesh>
            <circleGeometry args={[0.315, 64]} />
            <meshStandardMaterial
              map={staticTextures.hdMonogram}
              emissive="#F5DEB0"
              emissiveMap={staticTextures.hdMonogram}
              emissiveIntensity={0.28}
              roughness={0.34}
              metalness={0.12}
            />
          </mesh>
          <mesh position={[0, 0, 0.002]}>
            <ringGeometry args={[0.31, 0.332, 64]} />
            <meshStandardMaterial
              color="#D6B16B"
              metalness={0.9}
              roughness={0.22}
              emissive="#D6B16B"
              emissiveIntensity={0.22}
            />
          </mesh>
        </group>

        <mesh position={[0, 2.28, -3.28]}>
          <boxGeometry args={[0.92, 0.026, 0.075]} />
          <meshStandardMaterial
            color="#D6B16B"
            metalness={0.88}
            roughness={0.22}
            emissive="#F6D598"
            emissiveIntensity={0.7}
          />
        </mesh>
        <mesh position={[0, 2.265, -3.28]}>
          <boxGeometry args={[0.84, 0.01, 0.03]} />
          <meshStandardMaterial color="#FFF3D6" emissive="#FFD588" emissiveIntensity={2.0} toneMapped={false} />
        </mesh>
        <RoundedBox args={[1.48, 0.7, 0.42]} radius={0.012} position={[0, 0.35, -3.18]}>
          <meshStandardMaterial map={staticTextures.walnutDark} roughness={0.55} />
        </RoundedBox>
        <mesh position={[0, 0.702, -2.97]}>
          <boxGeometry args={[1.48, 0.01, 0.012]} />
          <meshStandardMaterial color="#D6B16B" metalness={0.85} roughness={0.24} />
        </mesh>
      </group>

      {/* ==================== MAIN STUDIO WORKBENCH DESK ==================== */}
      <group>
        <RoundedBox args={[2.32, 0.052, 0.96]} radius={0.01} position={[0, 0.725, -0.45]}>
          <meshStandardMaterial map={staticTextures.walnutTop} roughness={0.46} metalness={0.05} />
        </RoundedBox>
        <mesh position={[0, 0.725, 0.032]}>
          <boxGeometry args={[2.32, 0.012, 0.008]} />
          <meshStandardMaterial color="#D6B16B" metalness={0.88} roughness={0.24} />
        </mesh>
        {[
          [-1.08, -0.02],
          [-1.08, -0.88],
          [1.08, -0.02],
          [1.08, -0.88],
        ].map(([lx, lz], i) => (
          <mesh key={`leg-${i}`} position={[lx, 0.35, lz]}>
            <boxGeometry args={[0.052, 0.7, 0.052]} />
            <meshStandardMaterial map={staticTextures.walnutDark} roughness={0.58} />
          </mesh>
        ))}
        <mesh position={[0, 0.5, -0.9]}>
          <boxGeometry args={[2.1, 0.35, 0.02]} />
          <meshStandardMaterial map={staticTextures.walnutDark} roughness={0.62} />
        </mesh>
        <mesh position={[0, 0.7525, -0.4]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.68, 0.76]} />
          <meshStandardMaterial map={staticTextures.leatherMat} roughness={0.82} metalness={0.05} />
        </mesh>

        {/* Right Pedestal Cabinet */}
        <group>
          <mesh position={[0.44, 0.45, -0.43]}>
            <boxGeometry args={[0.02, 0.5, 0.82]} />
            <meshStandardMaterial map={staticTextures.walnutDark} roughness={0.58} />
          </mesh>
          <mesh position={[1.06, 0.45, -0.43]}>
            <boxGeometry args={[0.02, 0.5, 0.82]} />
            <meshStandardMaterial map={staticTextures.walnutDark} roughness={0.58} />
          </mesh>
          <mesh position={[0.75, 0.45, -0.83]}>
            <boxGeometry args={[0.62, 0.5, 0.02]} />
            <meshStandardMaterial color="#181C24" roughness={0.8} />
          </mesh>
          <mesh position={[0.75, 0.21, -0.43]}>
            <boxGeometry args={[0.62, 0.02, 0.82]} />
            <meshStandardMaterial color="#11151E" roughness={0.82} />
          </mesh>
          <mesh position={[0.75, 0.1, -0.43]}>
            <boxGeometry args={[0.62, 0.22, 0.82]} />
            <meshStandardMaterial map={staticTextures.walnutDark} roughness={0.58} />
          </mesh>
        </group>

        {/* Animated Sliding Product Drawer (Scene 1) */}
        <group ref={drawerRef} position={[0.75, 0, 0]}>
          <RoundedBox args={[0.6, 0.2, 0.03]} radius={0.006} position={[0, 0.62, -0.01]}>
            <meshStandardMaterial map={staticTextures.walnutTop} roughness={0.48} />
          </RoundedBox>
          <RoundedBox args={[0.16, 0.014, 0.018]} radius={0.004} position={[0, 0.665, 0.018]}>
            <meshStandardMaterial
              color="#E0BE78"
              metalness={0.9}
              roughness={0.2}
              emissive="#D6B16B"
              emissiveIntensity={0.26}
            />
          </RoundedBox>
          <mesh position={[0, 0.52, -0.31]}>
            <boxGeometry args={[0.56, 0.016, 0.6]} />
            <meshStandardMaterial map={staticTextures.feltLiner} roughness={0.92} />
          </mesh>
          <mesh position={[-0.285, 0.6, -0.31]}>
            <boxGeometry args={[0.016, 0.16, 0.6]} />
            <meshStandardMaterial map={staticTextures.walnutDark} roughness={0.58} />
          </mesh>
          <mesh position={[0.285, 0.6, -0.31]}>
            <boxGeometry args={[0.016, 0.16, 0.6]} />
            <meshStandardMaterial map={staticTextures.walnutDark} roughness={0.58} />
          </mesh>
          <mesh position={[0, 0.6, -0.61]}>
            <boxGeometry args={[0.56, 0.16, 0.016]} />
            <meshStandardMaterial map={staticTextures.walnutDark} roughness={0.58} />
          </mesh>

          {/* 7 Interactive Rising Product Suite Cards */}
          {PRODUCTS.slice(0, 7).map((product, idx) => {
            const isHovered = hoveredCard === product.slug;
            return (
              <group
                key={product.slug}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onPointerOver={(e) => handleOver(e, () => setHoveredCard(product.slug))}
                onPointerOut={() => handleOut(() => setHoveredCard((c) => (c === product.slug ? null : c)))}
                onClick={(e) => {
                  e.stopPropagation();
                  if (poseRef.current.drawer > 0.35) {
                    onSelectProduct(product.slug);
                  }
                }}
              >
                <RoundedBox args={[0.278, 0.158, 0.008]} radius={0.003}>
                  <meshStandardMaterial
                    color={isHovered ? '#E5C27A' : '#1E2534'}
                    metalness={isHovered ? 0.85 : 0.45}
                    roughness={isHovered ? 0.25 : 0.45}
                    emissive={isHovered ? '#D6B16B' : '#000000'}
                    emissiveIntensity={isHovered ? 0.35 : 0}
                  />
                </RoundedBox>
                <Suspense fallback={null}>
                  <TexturedPlane
                    url={product.cover}
                    args={[0.266, 0.146]}
                    position={[0, 0, 0.0048]}
                    color={product.coming ? '#A4ACBC' : '#FFFFFF'}
                    emissiveIntensity={isHovered ? 0.46 : 0.26}
                  />
                </Suspense>
              </group>
            );
          })}
        </group>

        {/* Desk Artifact 1: Studio Display (Notion Life OS) */}
        <group
          ref={(el) => {
            deskHoverRefs.current.monitor = el;
          }}
          onPointerOver={(e) => handleOver(e, () => setHoveredDesk('monitor'))}
          onPointerOut={() => handleOut(() => setHoveredDesk((d) => (d === 'monitor' ? null : d)))}
          onClick={(e) => {
            e.stopPropagation();
            onSelectProduct('notion-life-os');
          }}
        >
          <mesh position={[0, 0.764, -0.7]}>
            <cylinderGeometry args={[0.048, 0.06, 0.018, 24]} />
            <meshStandardMaterial color="#1A202D" metalness={0.78} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.87, -0.72]}>
            <boxGeometry args={[0.036, 0.21, 0.022]} />
            <meshStandardMaterial color="#1A202D" metalness={0.78} roughness={0.3} />
          </mesh>
          <RoundedBox args={[0.68, 0.41, 0.028]} radius={0.012} position={[0, 1.12, -0.72]}>
            <meshStandardMaterial
              color="#141925"
              metalness={0.7}
              roughness={0.28}
              emissive={hoveredDesk === 'monitor' ? '#D6B16B' : '#000000'}
              emissiveIntensity={hoveredDesk === 'monitor' ? 0.16 : 0}
            />
          </RoundedBox>
          <Suspense fallback={null}>
            <TexturedPlane
              url="/assets/previews/notion-dashboard.jpg"
              args={[0.635, 0.365]}
              position={[0, 1.12, -0.704]}
              emissiveColor="#FFF9EE"
              emissiveIntensity={0.85}
              roughness={0.18}
            />
          </Suspense>
        </group>

        {/* Desk Artifact 2: Pro Tablet + Brass Stylus (Finance Sheets) */}
        <group
          ref={(el) => {
            deskHoverRefs.current.tablet = el;
          }}
          onPointerOver={(e) => handleOver(e, () => setHoveredDesk('tablet'))}
          onPointerOut={() => handleOut(() => setHoveredDesk((d) => (d === 'tablet' ? null : d)))}
          onClick={(e) => {
            e.stopPropagation();
            onSelectProduct('finance-sheets-suite');
          }}
        >
          <group position={[0.48, 0.76, -0.28]} rotation={[0, -0.24, 0]}>
            <RoundedBox args={[0.29, 0.013, 0.205]} radius={0.005}>
              <meshStandardMaterial
                color="#161C28"
                metalness={0.76}
                roughness={0.26}
                emissive={hoveredDesk === 'tablet' ? '#D6B16B' : '#000000'}
                emissiveIntensity={hoveredDesk === 'tablet' ? 0.18 : 0}
              />
            </RoundedBox>
            <Suspense fallback={null}>
              <TexturedPlane
                url="/assets/previews/finance-dashboard.jpg"
                args={[0.266, 0.182]}
                position={[0, 0.0072, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
                emissiveColor="#FFF8EA"
                emissiveIntensity={0.82}
                roughness={0.18}
              />
            </Suspense>
            <mesh position={[0.17, 0.004, 0.01]} rotation={[Math.PI / 2, 0, 0.08]}>
              <cylinderGeometry args={[0.004, 0.004, 0.16, 12]} />
              <meshStandardMaterial color="#D6B16B" metalness={0.9} roughness={0.22} />
            </mesh>
          </group>
        </group>

        {/* Desk Artifact 3: Linen Journal + Brass Pen (Canva Journals) */}
        <group
          ref={(el) => {
            deskHoverRefs.current.journal = el;
          }}
          onPointerOver={(e) => handleOver(e, () => setHoveredDesk('journal'))}
          onPointerOut={() => handleOut(() => setHoveredDesk((d) => (d === 'journal' ? null : d)))}
          onClick={(e) => {
            e.stopPropagation();
            onSelectProduct('canva-journals-vault');
          }}
        >
          <group position={[-0.64, 0.766, -0.3]} rotation={[0, 0.18, 0]}>
            <RoundedBox args={[0.22, 0.028, 0.3]} radius={0.004}>
              <meshStandardMaterial color="#EAE1CE" roughness={0.84} />
            </RoundedBox>
            <mesh position={[0, 0.0148, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.21, 0.29]} />
              <meshStandardMaterial
                map={staticTextures.journalCover}
                roughness={0.8}
                emissive={hoveredDesk === 'journal' ? '#E4C585' : '#000000'}
                emissiveIntensity={hoveredDesk === 'journal' ? 0.18 : 0}
              />
            </mesh>
            <mesh position={[0.01, 0.02, 0.04]} rotation={[Math.PI / 2, 0, -0.68]}>
              <cylinderGeometry args={[0.0045, 0.0045, 0.18, 12]} />
              <meshStandardMaterial color="#D6B16B" metalness={0.9} roughness={0.2} />
            </mesh>
          </group>
        </group>

        {/* Desk Artifact 4: Hardcover Storybook (Kids Science) */}
        <group
          ref={(el) => {
            deskHoverRefs.current.book = el;
          }}
          onPointerOver={(e) => handleOver(e, () => setHoveredDesk('book'))}
          onPointerOut={() => handleOut(() => setHoveredDesk((d) => (d === 'book' ? null : d)))}
          onClick={(e) => {
            e.stopPropagation();
            onSelectProduct('kids-science-storybooks');
          }}
        >
          <group position={[-0.06, 0.765, -0.25]} rotation={[0, -0.07, 0]}>
            <RoundedBox args={[0.27, 0.024, 0.19]} radius={0.004}>
              <meshStandardMaterial color="#C8A25B" metalness={0.45} roughness={0.42} />
            </RoundedBox>
            <Suspense fallback={null}>
              <TexturedPlane
                url="/assets/covers/kids-science-storybooks.jpg"
                args={[0.256, 0.176]}
                position={[0, 0.0128, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
                emissiveIntensity={hoveredDesk === 'book' ? 0.36 : 0.18}
                roughness={0.35}
              />
            </Suspense>
          </group>
        </group>

        {/* Ceramic Espresso Cup */}
        <group position={[-0.36, 0.795, -0.54]}>
          <mesh>
            <cylinderGeometry args={[0.036, 0.03, 0.082, 24]} />
            <meshStandardMaterial color="#E2DAC9" roughness={0.42} metalness={0.05} />
          </mesh>
          <mesh position={[0, 0.039, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.031, 20]} />
            <meshStandardMaterial color="#2A190E" roughness={0.18} />
          </mesh>
        </group>

        {/* Sculpted Brushed Brass Architect Desk Lamp */}
        <group position={[0.94, 0.752, -0.55]}>
          <mesh position={[0, 0.012, 0]}>
            <cylinderGeometry args={[0.072, 0.084, 0.024, 28]} />
            <meshStandardMaterial color="#D6B16B" metalness={0.9} roughness={0.22} />
          </mesh>
          <mesh position={[0, 0.22, 0]}>
            <cylinderGeometry args={[0.009, 0.009, 0.42, 16]} />
            <meshStandardMaterial color="#D6B16B" metalness={0.9} roughness={0.22} />
          </mesh>
          <group position={[-0.02, 0.43, 0.05]} rotation={[0.34, 0, 0.18]}>
            <mesh>
              <coneGeometry args={[0.115, 0.145, 28, 1, true]} />
              <meshStandardMaterial
                color="#C9A057"
                metalness={0.86}
                roughness={0.24}
                side={THREE.DoubleSide}
              />
            </mesh>
            <mesh position={[0, -0.025, 0]}>
              <sphereGeometry args={[0.038, 16, 16]} />
              <meshStandardMaterial
                color="#FFF5DC"
                emissive="#FFD180"
                emissiveIntensity={2.5}
                toneMapped={false}
              />
            </mesh>
          </group>
        </group>
      </group>

      {/* ==================== SCENE 2: LEFT LICENSE DRAFTING TABLE ==================== */}
      <group position={[-1.6, 0, 0.2]} rotation={[0, 1.04, 0]}>
        <RoundedBox args={[0.92, 0.042, 0.76]} radius={0.008} position={[0, 0.73, 0]}>
          <meshStandardMaterial map={staticTextures.walnutTop} roughness={0.5} />
        </RoundedBox>
        {[
          [-0.4, -0.33],
          [0.4, -0.33],
          [-0.4, 0.33],
          [0.4, 0.33],
        ].map(([lx, lz], i) => (
          <mesh key={`lleg-${i}`} position={[lx, 0.36, lz]}>
            <boxGeometry args={[0.042, 0.72, 0.042]} />
            <meshStandardMaterial map={staticTextures.walnutDark} roughness={0.6} />
          </mesh>
        ))}

        <group position={[0, 0.85, -0.06]} rotation={[0.48, 0, 0]}>
          <RoundedBox args={[0.68, 0.022, 0.47]} radius={0.006}>
            <meshStandardMaterial color="#161B26" metalness={0.6} roughness={0.35} />
          </RoundedBox>
          <mesh position={[0, 0.0125, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.64, 0.448]} />
            <meshStandardMaterial
              map={dynamicTextures.ledgerTex}
              emissive="#FFF6E2"
              emissiveMap={dynamicTextures.ledgerTex}
              emissiveIntensity={0.04}
              roughness={0.94}
              metalness={0}
            />
          </mesh>
        </group>

        {(['personal', 'commercial', 'plr'] as const).map((tierId, idx) => {
          const px = -0.21 + idx * 0.21;
          const active = selectedLicense === tierId;
          return (
            <group
              key={tierId}
              position={[px, active ? 0.766 : 0.758, 0.28]}
              onPointerOver={(e) => handleOver(e, () => {})}
              onPointerOut={() => handleOut(() => {})}
              onClick={(e) => {
                e.stopPropagation();
                onSelectLicense(tierId);
              }}
            >
              <RoundedBox args={[0.165, 0.016, 0.082]} radius={0.003}>
                <meshStandardMaterial
                  color={active ? '#F0D9A8' : '#C8A35E'}
                  metalness={0.88}
                  roughness={0.22}
                  emissive="#D6B16B"
                  emissiveIntensity={active ? 0.42 : 0.12}
                />
              </RoundedBox>
              <mesh position={[0, 0.0086, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[0.155, 0.074]} />
                <meshStandardMaterial
                  map={dynamicTextures.plaqueTex[idx]}
                  emissive="#FFF4D6"
                  emissiveMap={dynamicTextures.plaqueTex[idx]}
                  emissiveIntensity={active ? 0.3 : 0.1}
                  roughness={0.38}
                />
              </mesh>
            </group>
          );
        })}

        <RoundedBox args={[0.072, 0.072, 0.072]} radius={0.006} position={[0.36, 0.786, 0.24]}>
          <meshStandardMaterial map={staticTextures.walnutDark} roughness={0.5} />
        </RoundedBox>
      </group>

      {/* ==================== SCENE 3: RIGHT ARCHITECTURAL FAQ EASEL (ALL 6 FAQS) ==================== */}
      <group position={[1.7, 0, 0.05]} rotation={[0, -1.0, 0]}>
        <mesh position={[-0.46, 0.55, -0.04]} rotation={[0, 0, 0.12]}>
          <boxGeometry args={[0.042, 1.12, 0.032]} />
          <meshStandardMaterial map={staticTextures.walnutDark} roughness={0.58} />
        </mesh>
        <mesh position={[0.46, 0.55, -0.04]} rotation={[0, 0, -0.12]}>
          <boxGeometry args={[0.042, 1.12, 0.032]} />
          <meshStandardMaterial map={staticTextures.walnutDark} roughness={0.58} />
        </mesh>
        <RoundedBox args={[1.06, 0.76, 0.034]} radius={0.008} position={[0, 1.15, 0]}>
          <meshStandardMaterial map={staticTextures.walnutDark} roughness={0.55} />
        </RoundedBox>
        <mesh position={[0, 1.532, 0.012]}>
          <boxGeometry args={[1.04, 0.008, 0.01]} />
          <meshStandardMaterial color="#D6B16B" metalness={0.85} roughness={0.24} />
        </mesh>
        <mesh position={[0, 1.15, 0.019]}>
          <planeGeometry args={[0.98, 0.68]} />
          <meshStandardMaterial map={staticTextures.slateBoard} roughness={0.88} />
        </mesh>

        {FAQ_PIN_LAYOUT.map((card, idx) => (
          <group
            key={`faq-note-${idx}`}
            ref={(el) => {
              faqRefs.current[idx] = el;
            }}
            position={card.pos}
            rotation={[0, 0, card.rotZ]}
            onPointerOver={(e) => handleOver(e, () => setHoveredFaq(idx))}
            onPointerOut={() => handleOut(() => setHoveredFaq((cur) => (cur === idx ? null : cur)))}
            onClick={(e) => {
              e.stopPropagation();
              onSelectFaq(idx);
            }}
          >
            <mesh>
              <boxGeometry args={[0.215, 0.215, 0.004]} />
              <meshStandardMaterial color="#DCD3BE" roughness={0.85} />
            </mesh>
            <mesh position={[0, 0, 0.0026]}>
              <planeGeometry args={[0.213, 0.213]} />
              <meshStandardMaterial
                map={dynamicTextures.faqTex[idx]}
                emissive="#FFF4DC"
                emissiveMap={dynamicTextures.faqTex[idx]}
                emissiveIntensity={selectedFaq === idx || hoveredFaq === idx ? 0.14 : 0.04}
                roughness={0.94}
                metalness={0}
              />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

export interface StudioRoomScene3DProps {
  poseRef: MutableRefObject<StudioCameraPose>;
  pointerRef: MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  lang: Lang;
  selectedLicense: LicenseTier['id'];
  selectedFaq: number | null;
  onSelectProduct: (slug: string) => void;
  onSelectLicense: (tier: LicenseTier['id']) => void;
  onSelectFaq: (idx: number) => void;
  onHoverInteractive: (hovering: boolean) => void;
}

export function StudioRoomScene3D(props: StudioRoomScene3DProps) {
  const [tabVisible, setTabVisible] = useState(true);
  const isCompactViewport = typeof window !== 'undefined' && window.innerWidth < 768;

  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  return (
    <div className="h-full w-full">
      <Canvas
        dpr={isCompactViewport ? [1, 1.35] : [1, 1.75]}
        frameloop={tabVisible ? 'always' : 'demand'}
        camera={{ position: [0, 1.18, 0.96], fov: 54, near: 0.05, far: 24 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.22,
        }}
      >
        <color attach="background" args={['#07090F']} />
        <fog attach="fog" args={['#07090F', 5.4, 12.6]} />

        <hemisphereLight args={['#94B2DF', '#322419', 0.72]} />
        <ambientLight intensity={0.34} color="#DCE6F8" />
        <directionalLight position={[-2.2, 3.8, 2.2]} intensity={0.78} color="#DCE8FF" />
        <pointLight position={[0.92, 1.12, -0.46]} color="#FFD08E" intensity={4.6} distance={5.6} decay={1.6} />
        <pointLight position={[0, 2.18, -2.85]} color="#FFE0AE" intensity={3.8} distance={6.4} decay={1.5} />
        <pointLight position={[-1.45, 1.62, 0.45]} color="#FFE4BD" intensity={1.35} distance={3.8} decay={1.6} />
        <pointLight position={[1.38, 1.62, 0.45]} color="#FFE4BD" intensity={1.3} distance={3.8} decay={1.6} />

        <StudioEnvironment />
        <StudioRoomInner {...props} />
        <StudioPostFX enabled={!props.reducedMotion} vignette />
      </Canvas>
    </div>
  );
}
