// The 3D stage of a layer egg: nested jewelled shells that open one by one.
// Loaded on demand by LayerEgg.astro. Every colour is read from the design
// tokens at run time, so the egg follows the theme switch.
import {
  ACESFilmicToneMapping, AdditiveBlending, AmbientLight, BackSide, BoxGeometry, BufferGeometry, CanvasTexture, Color, CylinderGeometry, ExtrudeGeometry, Shape,
  DirectionalLight, DoubleSide, Float32BufferAttribute, Group, IcosahedronGeometry, LatheGeometry, Mesh, MeshBasicMaterial,
  MeshPhysicalMaterial, MeshStandardMaterial, PerspectiveCamera, PMREMGenerator, Points, PointsMaterial, Scene, SphereGeometry,
  SRGBColorSpace, TorusGeometry, Vector2, Vector3, WebGLRenderer, type Material, type Texture,
} from "three";
import { EGG, LOGO, enamel, hex, phiAt, pick, profile, rows, type EggTone } from "../lib/layer-eggs";

export interface EggScene {
  setDepth(depth: number, instant: boolean): void;
  turn(dx: number, dy?: number): void;
  setActive(on: boolean): void;
  setReduced(on: boolean): void;
  dispose(): void;
}
interface Options {
  tones: EggTone[];
  core: "gem" | "stack";
  reduced: boolean;
  onLost: () => void;
}

/** Each shell is this much smaller than the one around it. */
const RHO = 0.74;
const PULSES = 5;
/** How far the top of a shell lifts as it opens. */
const LIFT = 0.8;
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));

/** A point on the egg, lifted off the surface along its normal. */
function surf(t: number, phi: number, lift: number, out: Vector3, normal?: Vector3) {
  const [x, y] = profile(t);
  const [x1, y1] = profile(t + 1e-3);
  const [x0, y0] = profile(t - 1e-3);
  const l = Math.hypot(x1 - x0, y1 - y0);
  const nx = -(y1 - y0) / l, ny = (x1 - x0) / l;
  const c = Math.cos(phi), s = Math.sin(phi);
  out.set((x + nx * lift) * c, y + ny * lift, (x + nx * lift) * s);
  normal?.set(nx * c, ny, nx * s);
  return out;
}

/** Collects thin tubes and small gems into one geometry. */
class Builder {
  pos: number[] = [];
  idx: number[] = [];
  /** A four-sided tube along a path given as (t, phi) samples on the egg. */
  tube(path: [number, number][], radius: number, lift: number, closed = false) {
    const pts = path.map(([t, p]) => surf(t, p, lift, new Vector3()));
    const nrm = path.map(([t, p]) => { const n = new Vector3(); surf(t, p, lift, new Vector3(), n); return n; });
    const base = this.pos.length / 3;
    const T = new Vector3(), B = new Vector3(), n = pts.length;
    for (let k = 0; k < n; k++) {
      const next = closed ? pts[(k + 1) % n] : pts[Math.min(k + 1, n - 1)];
      const prev = closed ? pts[(k - 1 + n) % n] : pts[Math.max(k - 1, 0)];
      T.subVectors(next, prev).normalize();
      B.crossVectors(T, nrm[k]).normalize();
      const p = pts[k], m = nrm[k], h = radius * 0.8;
      this.pos.push(p.x + m.x * h, p.y + m.y * h, p.z + m.z * h, p.x + B.x * radius, p.y + B.y * radius, p.z + B.z * radius);
      this.pos.push(p.x - m.x * h, p.y - m.y * h, p.z - m.z * h, p.x - B.x * radius, p.y - B.y * radius, p.z - B.z * radius);
    }
    const rings = closed ? n : n - 1;
    for (let k = 0; k < rings; k++) {
      for (let q = 0; q < 4; q++) {
        const a = base + k * 4 + q, b = base + k * 4 + ((q + 1) % 4);
        const c = base + ((k + 1) % n) * 4 + q, d = base + ((k + 1) % n) * 4 + ((q + 1) % 4);
        this.idx.push(a, c, b, b, c, d);
      }
    }
  }
  /** A small cut stone sitting on the surface. */
  gem(t: number, phi: number, r: number, lift: number) {
    const p = new Vector3(), n = new Vector3();
    surf(t, phi, lift, p, n);
    const u = new Vector3(-Math.sin(phi), 0, Math.cos(phi));
    const v = new Vector3().crossVectors(n, u);
    const base = this.pos.length / 3;
    const add = (d: Vector3, k: number) => this.pos.push(p.x + d.x * k, p.y + d.y * k, p.z + d.z * k);
    add(n, r * 0.7); add(n, -r * 0.7); add(u, r); add(u, -r); add(v, r); add(v, -r);
    for (const [a, b, c] of [[0, 2, 4], [0, 4, 3], [0, 3, 5], [0, 5, 2], [1, 4, 2], [1, 3, 4], [1, 5, 3], [1, 2, 5]]) this.idx.push(base + a, base + b, base + c);
  }
  build() {
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(this.pos, 3));
    g.setIndex(this.idx);
    g.computeVertexNormals();
    return g;
  }
}

interface HalfParts {
  shell: BufferGeometry;
  gold: BufferGeometry;
  nerve: BufferGeometry;
  nodes: number[];
  links: Vector3[][];
}

/** The shared geometry of one half of a shell. */
function buildHalf(half: "top" | "bottom"): HalfParts {
  const top = half === "top";
  const N = EGG.strands;
  const rs = rows(half);
  const j0 = top ? 0 : EGG.rowsTop;
  const [from, to] = top ? [1e-3, EGG.seam] : [EGG.seam, Math.PI - 1e-3];
  const pts: Vector2[] = [];
  for (let k = 0; k <= 32; k++) {
    const [x, y] = profile(from + ((to - from) * k) / 32);
    pts.push(new Vector2(x, y));
  }
  const shell = new LatheGeometry(pts, 72);

  const gold = new Builder(), nerve = new Builder();
  const nodes: number[] = [], links: Vector3[][] = [];
  const p = new Vector3();
  // The gold trellis: strands winding both ways, crossing on every row.
  for (let j = 0; j < rs.length - 1; j++) {
    for (let i = 0; i < N; i++) {
      for (const dir of [1, -1]) {
        const a = phiAt(i, j0 + j);
        gold.tube(Array.from({ length: 7 }, (_, k) => [rs[j] + ((rs[j + 1] - rs[j]) * k) / 6, a + (dir * Math.PI * k) / (6 * N)] as [number, number]), 0.015, 0.012);
      }
    }
  }
  // The seam band, a collar near the pole, and a finer line beside the seam.
  const ring = (t: number) => Array.from({ length: 72 }, (_, k) => [t, (k * 2 * Math.PI) / 72] as [number, number]);
  gold.tube(ring(EGG.seam + (top ? -0.02 : 0.02)), 0.03, 0.014, true);
  gold.tube(ring(EGG.seam + (top ? -0.085 : 0.085)), 0.01, 0.012, true);
  gold.tube(ring(top ? EGG.top : EGG.bottom), 0.02, 0.012, true);
  // Neurons: a glowing stone on every crossing, and fine links between some of them.
  for (let j = 0; j < rs.length; j++) {
    const seamRow = top ? j === rs.length - 1 : j === 0;
    for (let i = 0; i < N; i++) {
      const a = phiAt(i, j0 + j);
      if (!seamRow) {
        nerve.gem(rs[j], a, 0.042, 0.03);
        surf(rs[j], a, 0.05, p);
        nodes.push(p.x, p.y, p.z);
      }
      const link = (path: [number, number][]) => {
        nerve.tube(path, 0.0095, 0.016);
        links.push(path.map(([t, f]) => surf(t, f, 0.03, new Vector3())));
      };
      // Down the long diagonal of a cell.
      if (j + 2 < rs.length && pick(i, j0 + j, 1) < 0.55) {
        const bend = (pick(i, j0 + j, 2) - 0.5) * 0.22;
        link(Array.from({ length: 9 }, (_, k) => [rs[j] + ((rs[j + 2] - rs[j]) * k) / 8, a + Math.sin((k / 8) * Math.PI) * bend] as [number, number]));
      }
      // Across the short diagonal.
      if (!seamRow && j > 0 && pick(i, j0 + j, 3) < 0.4) {
        const dip = (pick(i, j0 + j, 4) - 0.5) * 0.12;
        link(Array.from({ length: 9 }, (_, k) => [rs[j] + Math.sin((k / 8) * Math.PI) * dip, a + (2 * Math.PI * k) / (8 * N)] as [number, number]));
      }
    }
  }
  return { shell, gold: gold.build(), nerve: nerve.build(), nodes, links };
}

interface Half {
  pivot: Group;
  points: Points;
  parts: HalfParts;
  pulses: { link: number; u: number; speed: number }[];
}
interface Layer {
  group: Group;
  halves: Half[];
  enamel: MeshPhysicalMaterial;
  nerve: MeshBasicMaterial;
  glow: PointsMaterial;
  tone: EggTone;
  core?: Group;
}

export function mount(canvas: HTMLCanvasElement, opts: Options): EggScene {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.setClearAlpha(0);
  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 60);
  const key = new DirectionalLight(0xffffff, 1.5);
  key.position.set(3, 5, 4);
  const rim = new DirectionalLight(0xffffff, 1.6);
  rim.position.set(-4, 2, -3);
  const ambient = new AmbientLight(0xffffff, 0.3);
  scene.add(key, rim, ambient);

  // A soft round sprite, used for every glow.
  const dot = document.createElement("canvas");
  dot.width = dot.height = 64;
  const ctx = dot.getContext("2d")!;
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.25, "rgba(255,255,255,0.55)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const sprite = new CanvasTexture(dot);

  const goldMat = new MeshStandardMaterial({ metalness: 1, roughness: 0.24, side: DoubleSide });
  const liningMat = new MeshStandardMaterial({ metalness: 1, roughness: 0.38 });
  const glowPoints = (size: number) => new PointsMaterial({ map: sprite, size, transparent: true, depthWrite: false, blending: AdditiveBlending, sizeAttenuation: true });

  const tilt = new Group();
  const rig = new Group();
  tilt.add(rig);
  scene.add(tilt);

  const parts = { top: buildHalf("top"), bottom: buildHalf("bottom") };
  const [seamX, seamY] = profile(EGG.seam);
  const cap = new SphereGeometry(0.085, 16, 10);
  const jewel = new IcosahedronGeometry(0.075, 0);
  const n = opts.tones.length;

  // The crown of the outer shell: the iCode graph mark, in gold, with its two
  // nodes as glowing stones. It faces the viewer at rest and turns with the egg.
  const crownA = new MeshBasicMaterial({ toneMapped: false }), crownB = new MeshBasicMaterial({ toneMapped: false });
  const crownGlowA = glowPoints(1.1), crownGlowB = glowPoints(0.5);
  let crown: Group | null = null;
  function buildCrown() {
    const crown = new Group(), u = LOGO.scale, up = new Vector3(0, 1, 0);
    const to = (x: number, y: number) => new Vector3((x - LOGO.stem[0]) * u, (LOGO.base - y) * u, 0);
    for (const [x1, y1, x2, y2] of [LOGO.stem, LOGO.branch]) {
      const a = to(x1, y1), b = to(x2, y2);
      const rod = new Mesh(new CylinderGeometry((LOGO.stroke / 2) * u, (LOGO.stroke / 2) * u, a.distanceTo(b), 12), goldMat);
      rod.position.copy(a).add(b).multiplyScalar(0.5);
      rod.quaternion.setFromUnitVectors(up, b.clone().sub(a).normalize());
      crown.add(rod);
    }
    for (const [x, y, w, h, r] of LOGO.blocks) {
      const bevel = 0.9 * u, hw = (w / 2) * u - bevel, hh = (h / 2) * u - bevel, rr = r * u - bevel;
      const shape = new Shape();
      shape.moveTo(-hw + rr, -hh);
      shape.lineTo(hw - rr, -hh).quadraticCurveTo(hw, -hh, hw, -hh + rr);
      shape.lineTo(hw, hh - rr).quadraticCurveTo(hw, hh, hw - rr, hh);
      shape.lineTo(-hw + rr, hh).quadraticCurveTo(-hw, hh, -hw, hh - rr);
      shape.lineTo(-hw, -hh + rr).quadraticCurveTo(-hw, -hh, -hw + rr, -hh);
      const geo = new ExtrudeGeometry(shape, { depth: 5 * u, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 6 });
      geo.translate(0, 0, -2.5 * u);
      const block = new Mesh(geo, goldMat);
      block.position.copy(to(x + w / 2, y + h / 2));
      crown.add(block);
    }
    const stone = (at: Vector3, r: number, mat: Material, glowMat: PointsMaterial) => {
      const gem = new Mesh(new SphereGeometry(r, 24, 16), mat);
      gem.position.copy(at);
      const g = new BufferGeometry();
      g.setAttribute("position", new Float32BufferAttribute([at.x, at.y, at.z], 3));
      crown.add(gem, new Points(g, glowMat));
    };
    stone(to(LOGO.node.x, LOGO.node.y), LOGO.node.r * u, crownA, crownGlowA);
    const open = to(LOGO.open.x, LOGO.open.y);
    const hoop = new Mesh(new TorusGeometry(LOGO.open.r * u, (LOGO.stroke / 2) * u, 8, 28), goldMat);
    hoop.position.copy(open);
    crown.add(hoop);
    stone(open, (LOGO.open.r - LOGO.stroke / 2) * u, crownB, crownGlowB);
    crown.position.y = EGG.a + 0.035;
    return crown;
  }

  const layers: Layer[] = opts.tones.map((tone, i) => {
    const group = new Group();
    group.scale.setScalar(RHO ** i);
    rig.add(group);
    // Shells are smooth enamel under a clear coat; the core is a cut, mirror-bright stone.
    const enamelMat = i === n - 1
      ? new MeshPhysicalMaterial({ metalness: 0.55, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.3, flatShading: true })
      : new MeshPhysicalMaterial({ metalness: 0, roughness: 0.26, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 0.55, side: DoubleSide });
    const nerve = new MeshBasicMaterial({ side: DoubleSide, toneMapped: false });
    const glow = glowPoints(0.36);
    const layer: Layer = { group, halves: [], enamel: enamelMat, nerve, glow, tone };
    if (i === n - 1) {
      layer.core = buildCore(layer);
      group.add(layer.core);
      return layer;
    }
    for (const name of ["top", "bottom"] as const) {
      const hp = parts[name];
      // The top half turns on a hinge at the back of the seam.
      const pivot = new Group();
      const inner = new Group();
      pivot.position.set(-seamX, seamY, 0);
      inner.position.set(seamX, -seamY, 0);
      pivot.add(inner);
      const lining = new Mesh(hp.shell, liningMat);
      lining.scale.setScalar(0.985);
      const pos = new Float32Array(hp.nodes.length + PULSES * 3);
      pos.set(hp.nodes);
      const geo = new BufferGeometry();
      geo.setAttribute("position", new Float32BufferAttribute(pos, 3));
      const points = new Points(geo, glow);
      points.frustumCulled = false;
      inner.add(new Mesh(hp.shell, enamelMat), lining, new Mesh(hp.gold, goldMat), new Mesh(hp.nerve, nerve), points);
      const end = new Mesh(cap, goldMat);
      if (name === "top") {
        end.position.y = EGG.a + 0.01;
        end.scale.set(1, 0.6, 1);
        if (i === 0) {
          crown = buildCrown();
          inner.add(crown);
        } else {
          const stone = new Mesh(jewel, nerve);
          stone.position.y = EGG.a + 0.12;
          inner.add(stone);
        }
      } else {
        end.position.y = -EGG.a;
        end.scale.set(1.7, 0.45, 1.7);
      }
      inner.add(end);
      group.add(pivot);
      layer.halves.push({ pivot, points, parts: hp, pulses: Array.from({ length: PULSES }, (_, k) => ({ link: Math.floor(pick(i, k, 5) * hp.links.length), u: pick(i, k, 6), speed: 0.35 + pick(i, k, 7) * 0.5 })) });
    }
    return layer;
  });

  /** What sits at the centre: a cut gem in a gold cage, or a stack of documents. */
  function buildCore(layer: Layer) {
    const core = new Group();
    if (opts.core === "gem") {
      const gem = new Mesh(new IcosahedronGeometry(0.62, 1), layer.enamel);
      gem.scale.y = 1.3;
      core.add(gem);
      const hoop = new TorusGeometry(1.02, 0.014, 6, 72);
      for (const [x, z] of [[1.15, 0.2], [1.15, 2.3], [1.15, 4.4]]) {
        const ring = new Mesh(hoop, goldMat);
        ring.rotation.set(x, 0, z, "ZXY");
        core.add(ring);
      }
    } else {
      const slab = new BoxGeometry(1.3, 0.085, 0.95);
      const line = new BoxGeometry(1.34, 0.02, 0.99);
      for (let k = 0; k < 7; k++) {
        const y = (k - 3) * 0.16;
        const page = new Mesh(slab, k % 2 ? goldMat : layer.enamel);
        page.position.y = y;
        page.rotation.y = (pick(k, 1, 8) - 0.5) * 0.5;
        core.add(page);
        if (k < 6) {
          const seam = new Mesh(line, layer.nerve);
          seam.position.y = y + 0.08;
          seam.rotation.y = page.rotation.y;
          core.add(seam);
        }
      }
    }
    // Neurons around the core, and one large soft glow behind them.
    const count = 18;
    const pos = new Float32Array((count + 1) * 3);
    for (let k = 0; k < count; k++) {
      const a = pick(k, 2, 9) * Math.PI * 2, b = Math.acos(2 * pick(k, 3, 9) - 1), r = 0.95 + pick(k, 4, 9) * 0.2;
      pos.set([r * Math.sin(b) * Math.cos(a), r * Math.cos(b) * 1.15, r * Math.sin(b) * Math.sin(a)], k * 3);
    }
    const geo = new BufferGeometry();
    geo.setAttribute("position", new Float32BufferAttribute(pos, 3));
    core.add(new Points(geo, layer.glow));
    const aura = new BufferGeometry();
    aura.setAttribute("position", new Float32BufferAttribute([0, 0, 0], 3));
    const auraMat = glowPoints(2.6);
    auraMat.depthTest = false;
    auraMat.opacity = 0.25;
    const halo = new Points(aura, auraMat);
    halo.renderOrder = 2;
    halo.userData.aura = auraMat;
    core.add(halo);
    core.userData.aura = auraMat;
    return core;
  }

  // The ring that wraps every layer: gold, with three lights that travel round it.
  const halo = new Group();
  const haloMat = glowPoints(0.3);
  halo.add(new Mesh(new TorusGeometry(1.47, 0.013, 6, 120), goldMat), new Mesh(new TorusGeometry(1.53, 0.005, 5, 120), goldMat));
  const beadGeo = new BufferGeometry();
  beadGeo.setAttribute("position", new Float32BufferAttribute(new Float32Array(9), 3));
  const beads = new Points(beadGeo, haloMat);
  beads.frustumCulled = false;
  halo.add(beads);
  halo.rotation.set(1.33, 0.22, 0);
  scene.add(halo);

  // Colours, all from the tokens.
  const pmrem = new PMREMGenerator(renderer);
  let env: Texture | null = null;
  const srgb = (c: [number, number, number]) => new Color().setRGB(c[0] / 255, c[1] / 255, c[2] / 255, SRGBColorSpace);
  const lum = (c: Color) => 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
  function recolour() {
    const css = getComputedStyle(document.documentElement);
    const tok = (name: string) => hex(css.getPropertyValue(`--ic-color-${name}`));
    const bg = srgb(tok("bg")), ink = srgb(tok("ink"));
    const light = lum(bg) > lum(ink);
    const paper = light ? bg : ink, dark = light ? ink : bg;
    const gold = srgb(tok("accent")).lerp(srgb(tok("accent-pressed")), light ? 0.8 : 0.3);
    goldMat.color.copy(gold);
    liningMat.color.copy(gold);
    for (const layer of layers) {
      const tone = tok(layer.tone);
      layer.enamel.color.copy(srgb(enamel(tone, 0.06)));
      const bright = srgb(tone).lerp(paper, light ? 0.55 : 0.3);
      layer.nerve.color.copy(bright);
      layer.glow.color.copy(bright);
      if (layer.core) {
        // On a light page the gem leans toward the ink instead of the paper, so it keeps its depth.
        layer.enamel.color.copy(light ? srgb(tone).lerp(dark, 0.5) : srgb(tone).lerp(paper, 0.15));
        layer.enamel.emissive.copy(srgb(tone)).multiplyScalar(light ? 0.22 : 0.3);
        layer.enamel.envMapIntensity = light ? 0.65 : 1.3;
        (layer.core.userData.aura as PointsMaterial).color.copy(bright);
      }
    }
    // As in Logo.astro: the top node is the accent, the open node takes the page background.
    const accent = srgb(tok("accent"));
    crownA.color.copy(accent);
    crownGlowA.color.copy(accent);
    crownB.color.copy(bg);
    crownGlowB.color.copy(accent);
    haloMat.color.copy(srgb(tok("info")).lerp(paper, 0.4));
    rim.color.copy(srgb(tok("info")).lerp(paper, 0.5));
    // A small studio for the metal to reflect: a dim room with soft lamps.
    const room = new Scene();
    const disposable: (BufferGeometry | Material)[] = [];
    const lamp = (colour: Color, power: number, w: number, h: number, x: number, y: number, z: number) => {
      const g = new BoxGeometry(w, h, 0.1), m = new MeshBasicMaterial({ color: colour.clone().multiplyScalar(power), side: DoubleSide });
      disposable.push(g, m);
      const mesh = new Mesh(g, m);
      mesh.position.set(x, y, z);
      mesh.lookAt(0, 0, 0);
      room.add(mesh);
    };
    const wallG = new SphereGeometry(30, 16, 12), wallM = new MeshBasicMaterial({ color: dark.clone().lerp(paper, light ? 0.5 : 0.06), side: BackSide });
    disposable.push(wallG, wallM);
    room.add(new Mesh(wallG, wallM));
    lamp(paper, 9, 9, 9, 2, 11, 3);
    lamp(srgb(tok("accent-hover")).lerp(paper, light ? 0.8 : 0), 7, 5, 9, 11, 2, 4);
    lamp(srgb(tok("info")).lerp(paper, 0.3), 6, 4, 10, -11, 1, -2);
    lamp(paper, 5, 12, 1.2, 0, -3, 11);
    lamp(paper, 3, 8, 3, -3, -9, 3);
    const next = pmrem.fromScene(room, 0.03).texture;
    env?.dispose();
    env = next;
    scene.environment = env;
    for (const d of disposable) d.dispose();
    renderer.toneMappingExposure = light ? 1.05 : 1.15;
    kick();
  }

  // Depth: 0 is the closed outer shell; each whole number opens one more.
  let depth = 0, from = 0, target = 0, started = 0, span = 0;
  let yaw = 0, pitch = 0, clock = 0;
  let reduced = opts.reduced, active = false, raf = 0, last = 0;

  // The view centres on the crowned outer shell, then settles on the inner ones.
  // While the crown is on view the frame grows to hold it, lifted and all.
  let dist = 8, aspect = 1;
  const tan = Math.tan((camera.fov * Math.PI) / 360);
  const smooth = (x: number) => x * x * (3 - 2 * x);
  /** How much of the crown is left: it folds away as its shell lifts clear. */
  const crownSize = (d: number) => 1 - smooth(clamp((d - 0.6) / 0.35, 0, 1));
  function aim() {
    const k = ease(clamp((depth - 0.35) / 0.65, 0, 1));
    let mid = 0.3 - 0.24 * k, half = 1.84;
    // The top of the crown, in view units: the shell lifts, the crown shrinks, the rig scales up.
    const f = crownSize(depth);
    if (f > 0) {
      const top = ((EGG.a + 0.035 + LIFT * ease(clamp(depth, 0, 1)) + LOGO.base * LOGO.scale * f) * RHO ** -depth) + 0.3;
      const hi = Math.max(mid + half, top), lo = mid - half;
      mid = (hi + lo) / 2;
      half = (hi - lo) / 2;
    }
    dist = Math.max(half / tan, 1.62 / (tan * aspect));
    camera.position.set(0, mid + dist * 0.13, dist);
    camera.lookAt(0, mid, 0);
  }

  function pose(d: number) {
    aim();
    rig.scale.setScalar(RHO ** -d);
    layers.forEach((layer, i) => {
      const o = d - i;
      layer.group.visible = o > -1 && o < 1.85;
      if (layer.core) {
        return;
      }
      const e = ease(clamp(o, 0, 1)), extra = Math.max(0, o - 1);
      const [top, bottom] = layer.halves;
      // As a shell opens its halves draw in, then shrink away once it is clear, as the
      // crown does, so they stay inside the stage.
      const shrink = Math.max(0.001, (1 - 0.5 * smooth(clamp((o - 0.4) / 0.6, 0, 1))) * (1 - smooth(clamp(extra / 0.6, 0, 1))));
      top.pivot.scale.setScalar(shrink);
      bottom.pivot.scale.setScalar(shrink);
      top.pivot.position.y = seamY + e * LIFT + extra * 0.9;
      top.pivot.rotation.z = -e * 0.42;
      bottom.pivot.position.y = seamY - e * 1.3 - extra * 0.9;
    });
  }

  function update(dt: number, now: number) {
    if (depth !== target) {
      const u = span > 0 ? clamp((now - started) / span, 0, 1) : 1;
      depth = u >= 1 ? target : from + (target - from) * ease(u);
    }
    if (!reduced) {
      clock += dt;
      yaw += dt * 0.14;
    }
    pose(depth);
    if (crown) {
      const f = crownSize(depth);
      crown.visible = f > 0.01;
      crown.scale.setScalar(Math.max(f, 0.01));
    }
    rig.rotation.y = yaw;
    tilt.rotation.x = pitch;
    halo.rotation.z = clock * 0.1;
    const bead = beadGeo.getAttribute("position");
    for (let k = 0; k < 3; k++) {
      const a = clock * 0.5 + (k * Math.PI * 2) / 3;
      bead.setXYZ(k, Math.cos(a) * 1.47, Math.sin(a) * 1.47, 0);
    }
    bead.needsUpdate = true;
    // Signals travel along the neuron links of the shells in view.
    for (const layer of layers) {
      if (!layer.group.visible) continue;
      if (layer.core) {
        layer.core.rotation.y = clock * 0.25;
        (layer.core.userData.aura as PointsMaterial).opacity = 0.24 + Math.sin(clock * 1.6) * 0.07;
        continue;
      }
      for (const half of layer.halves) {
        const attr = half.points.geometry.getAttribute("position");
        const first = half.parts.nodes.length / 3;
        half.pulses.forEach((pulse, k) => {
          pulse.u += dt * pulse.speed;
          if (pulse.u > 1) {
            pulse.u = 0;
            pulse.link = Math.floor(Math.random() * half.parts.links.length);
          }
          const path = half.parts.links[pulse.link];
          const f = pulse.u * (path.length - 1), a = Math.floor(f), b = Math.min(a + 1, path.length - 1);
          attr.setXYZ(first + k, path[a].x + (path[b].x - path[a].x) * (f - a), path[a].y + (path[b].y - path[a].y) * (f - a), path[a].z + (path[b].z - path[a].z) * (f - a));
        });
        attr.needsUpdate = true;
      }
    }
  }

  function frame(now: number) {
    raf = 0;
    const dt = clamp((now - last) / 1000, 0, 0.05);
    last = now;
    update(dt, now);
    renderer.render(scene, camera);
    if (active && (!reduced || depth !== target)) raf = requestAnimationFrame(frame);
  }
  function kick() {
    if (raf || !active) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = aspect = w / h;
    aim();
    camera.updateProjectionMatrix();
    kick();
  }
  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);

  const themes = new MutationObserver(recolour);
  themes.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const queries = ["(prefers-color-scheme: light)", "(prefers-contrast: more)"].map((q) => matchMedia(q));
  queries.forEach((q) => q.addEventListener("change", recolour));
  let gone = false, disposed = false;
  const lost = (event: Event) => {
    gone = true;
    event.preventDefault();
    opts.onLost();
  };
  canvas.addEventListener("webglcontextlost", lost);

  recolour();
  resize();
  pose(0);

  return {
    setDepth(d, instant) {
      target = clamp(d, 0, n - 1);
      if (instant || reduced) {
        depth = target;
      } else {
        from = depth;
        started = performance.now();
        span = Math.min(2200, 1150 * Math.abs(target - from));
      }
      kick();
    },
    turn(dx, dy = 0) {
      yaw += dx;
      pitch = clamp(pitch + dy, -0.45, 0.45);
      kick();
    },
    setActive(on) {
      active = on;
      if (on) kick();
      else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    },
    setReduced(on) {
      reduced = on;
      kick();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      active = false;
      if (raf) cancelAnimationFrame(raf);
      sizes.disconnect();
      themes.disconnect();
      queries.forEach((q) => q.removeEventListener("change", recolour));
      canvas.removeEventListener("webglcontextlost", lost);
      scene.traverse((o) => {
        const m = o as Mesh;
        m.geometry?.dispose();
        for (const mat of [m.material].flat()) (mat as Material | undefined)?.dispose();
      });
      env?.dispose();
      sprite.dispose();
      pmrem.dispose();
      renderer.dispose();
      // Hand the GPU context back now, not when the page is collected.
      if (!gone) renderer.forceContextLoss();
    },
  };
}
