// The 3D core of the homepage technology orbit: a planet with two thin rings
// tilting around it. Loaded on demand by TechOrbit.astro. The canvas is
// transparent, so the page background shows through, and every colour is read
// from the design tokens, so the core follows the theme switch.
import {
  AmbientLight, BufferGeometry, Color, DirectionalLight, Float32BufferAttribute, Group, LineBasicMaterial, LineSegments, Mesh,
  MeshBasicMaterial, MeshStandardMaterial, PerspectiveCamera, Scene, SphereGeometry, SRGBColorSpace, TorusGeometry, WebGLRenderer,
} from "three";

export interface OrbitCore {
  setActive(on: boolean): void;
  setReduced(on: boolean): void;
  tint(): void;
  dispose(): void;
}

const token = (css: CSSStyleDeclaration, name: string, fallback: string) => {
  const v = css.getPropertyValue(`--ic-color-${name}`).trim();
  return new Color(/^#[0-9a-f]{3,8}$/i.test(v) ? v.slice(0, 7) : fallback);
};

/** Latitude and longitude lines just above the planet's surface. */
function graticule(radius: number) {
  const pos: number[] = [];
  const at = (lat: number, lon: number) => [radius * Math.cos(lat) * Math.cos(lon), radius * Math.sin(lat), radius * Math.cos(lat) * Math.sin(lon)];
  const steps = 64;
  for (const lat of [-0.9, -0.45, 0, 0.45, 0.9]) {
    for (let k = 0; k < steps; k++) pos.push(...at(lat, (k / steps) * Math.PI * 2), ...at(lat, ((k + 1) / steps) * Math.PI * 2));
  }
  for (let m = 0; m < 8; m++) {
    const lon = (m / 8) * Math.PI;
    for (let k = 0; k < steps; k++) pos.push(...at(-Math.PI / 2 + (k / steps) * Math.PI * 2, lon), ...at(-Math.PI / 2 + ((k + 1) / steps) * Math.PI * 2, lon));
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  return g;
}

export function mount(canvas: HTMLCanvasElement, opts: { reduced: boolean; onLost: () => void }): OrbitCore {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0.35, 6.2);
  camera.lookAt(0, 0, 0);

  const planetMat = new MeshStandardMaterial({ roughness: 0.55, metalness: 0.15 });
  const planet = new Mesh(new SphereGeometry(1, 64, 48), planetMat);
  const gridMat = new LineBasicMaterial({ transparent: true, opacity: 0.28 });
  const grid = new LineSegments(graticule(1.004), gridMat);
  const globe = new Group();
  globe.add(planet, grid);
  globe.rotation.z = 0.32;

  // Two thin rings, each tilted on its own axis, turning slowly.
  const ringMatA = new MeshBasicMaterial();
  const ringMatB = new MeshBasicMaterial({ transparent: true, opacity: 0.75 });
  const ringA = new Mesh(new TorusGeometry(1.42, 0.012, 8, 160), ringMatA);
  const ringB = new Mesh(new TorusGeometry(1.62, 0.008, 8, 160), ringMatB);
  const holderA = new Group(), holderB = new Group();
  holderA.rotation.set(1.08, 0, -0.3);
  holderB.rotation.set(1.24, 0, 0.38);
  holderA.add(ringA);
  holderB.add(ringB);

  const ambient = new AmbientLight(0xffffff, 0.9);
  const key = new DirectionalLight(0xffffff, 1.6);
  key.position.set(-3, 3, 4);
  const rim = new DirectionalLight(0xffffff, 0.8);
  rim.position.set(3, -1, -3);
  scene.add(globe, holderA, holderB, ambient, key, rim);

  function tint() {
    const css = getComputedStyle(document.documentElement);
    const accent = token(css, "accent", "#fdba74");
    const bg = token(css, "bg", "#0f172a");
    const dark = bg.r + bg.g + bg.b < 1.5;
    planetMat.color.copy(token(css, "panel", "#1e293b")).lerp(accent, 0.03);
    planetMat.emissive.copy(accent).multiplyScalar(dark ? 0.02 : 0);
    rim.color.copy(accent).lerp(new Color(0xffffff), 0.5);
    gridMat.color.copy(token(css, "soft", "#94a3b8"));
    ringMatA.color.copy(accent);
    ringMatB.color.copy(token(css, "soft", "#94a3b8"));
    render();
  }

  let width = 0, height = 0;
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h || (w === width && h === height)) return;
    width = w;
    height = h;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    render();
  }
  const sizer = new ResizeObserver(resize);
  sizer.observe(canvas);

  function render() {
    if (width && height) renderer.render(scene, camera);
  }

  let active = false, reduced = opts.reduced, frame = 0, last = 0;
  function tick(now: number) {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    globe.rotation.y += dt * 0.12;
    ringA.rotation.z += dt * 0.25;
    ringB.rotation.z -= dt * 0.18;
    holderA.rotation.y = Math.sin(now / 9000) * 0.12;
    holderB.rotation.y = Math.cos(now / 11000) * 0.1;
    render();
    frame = requestAnimationFrame(tick);
  }
  function loop() {
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    if (active && !reduced) frame = requestAnimationFrame(tick);
    else render();
  }

  const lost = (e: Event) => {
    e.preventDefault();
    opts.onLost();
  };
  canvas.addEventListener("webglcontextlost", lost);

  resize();
  tint();

  return {
    setActive(on) {
      active = on;
      loop();
    },
    setReduced(on) {
      reduced = on;
      loop();
    },
    tint,
    dispose() {
      cancelAnimationFrame(frame);
      sizer.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      scene.traverse((o) => {
        if (o instanceof Mesh || o instanceof LineSegments) {
          o.geometry.dispose();
          (o.material as { dispose(): void }).dispose();
        }
      });
      renderer.dispose();
    },
  };
}
