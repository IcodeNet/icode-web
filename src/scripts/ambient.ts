// Ambient motion: a faint constellation behind every page, and dotted waves in
// the hero and above the footer.
//
// - Colours come from the design tokens (read from CSS custom properties), so
//   both follow the theme and update when it changes.
// - The constellation drifts slowly, gathers gently towards the pointer, and
//   lights the nodes near a section as that section scrolls into view.
// - The waves ripple with scrolling and settle when scrolling stops.
// - Nothing runs while the tab is hidden or a canvas is off-screen. Under
//   reduced motion each canvas draws one still frame. Small screens get fewer
//   nodes, no pointer pull and a lower frame rate.

const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const small = matchMedia("(max-width: 47.99rem)");

type Palette = { line: string; node: string; glow: string; wave: string; wave2: string };

function readPalette(): Palette {
  const css = getComputedStyle(document.documentElement);
  const v = (name: string) => css.getPropertyValue(name).trim();
  return {
    line: v("--ic-color-info"),
    node: v("--ic-color-info"),
    glow: v("--ic-color-accent"),
    wave: v("--ic-color-info"),
    wave2: v("--ic-color-accent"),
  };
}

let palette = readPalette();
const onTheme: (() => void)[] = [];
new MutationObserver(() => {
  palette = readPalette();
  onTheme.forEach((f) => f());
}).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
matchMedia("(prefers-color-scheme: light)").addEventListener("change", () => {
  palette = readPalette();
  onTheme.forEach((f) => f());
});

function sizeCanvas(canvas: HTMLCanvasElement, w: number, h: number) {
  const dpr = Math.min(window.devicePixelRatio || 1, small.matches ? 1.5 : 2);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext("2d")!;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

/* ---------- Constellation ---------- */

function constellation() {
  const canvas = document.createElement("canvas");
  canvas.className = "constellation";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);

  let w = 0;
  let h = 0;
  let ctx: CanvasRenderingContext2D;
  type Node = { x: number; y: number; vx: number; vy: number; lit: number };
  let nodes: Node[] = [];
  const pointer = { x: -9999, y: -9999, active: false };

  function setup() {
    w = window.innerWidth;
    h = window.innerHeight;
    ctx = sizeCanvas(canvas, w, h);
    const count = small.matches ? 26 : Math.min(80, Math.round((w * h) / 16000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.12,
      vy: (Math.random() - 0.5) * 0.12,
      lit: 0,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const reach = small.matches ? 110 : 150;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > reach) continue;
        const lit = Math.max(a.lit, b.lit);
        ctx.globalAlpha = (1 - d / reach) * (0.16 + lit * 0.3);
        ctx.strokeStyle = lit > 0.2 ? palette.glow : palette.line;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
    for (const n of nodes) {
      ctx.globalAlpha = 0.35 + n.lit * 0.6;
      ctx.fillStyle = n.lit > 0.2 ? palette.glow : palette.node;
      ctx.beginPath();
      ctx.arc(n.x, n.y, 1.4 + n.lit * 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function step() {
    for (const n of nodes) {
      if (pointer.active && !small.matches) {
        const dx = pointer.x - n.x;
        const dy = pointer.y - n.y;
        const d = Math.hypot(dx, dy);
        if (d < 220 && d > 1) {
          n.vx += (dx / d) * 0.004;
          n.vy += (dy / d) * 0.004;
        }
      }
      n.vx *= 0.99;
      n.vy *= 0.99;
      n.vx += (Math.random() - 0.5) * 0.004;
      n.vy += (Math.random() - 0.5) * 0.004;
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < -20) n.x = w + 20;
      if (n.x > w + 20) n.x = -20;
      if (n.y < -20) n.y = h + 20;
      if (n.y > h + 20) n.y = -20;
      n.lit *= 0.985;
    }
  }

  // Light the nodes near a section as it enters the viewport.
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const r = e.target.getBoundingClientRect();
        const cy = Math.min(h, Math.max(0, r.top + Math.min(r.height, h) / 2));
        for (const n of nodes) {
          const d = Math.abs(n.y - cy);
          if (d < h * 0.25) n.lit = Math.max(n.lit, 1 - d / (h * 0.25));
        }
        if (reduce.matches) draw();
      }
    },
    { threshold: 0.25 },
  );
  document.querySelectorAll("main section").forEach((s) => io.observe(s));

  let raf = 0;
  let last = 0;
  const frame = (t: number) => {
    raf = requestAnimationFrame(frame);
    const minGap = small.matches ? 1000 / 30 : 1000 / 60;
    if (t - last < minGap) return;
    last = t;
    step();
    draw();
  };
  const start = () => {
    if (!raf && !reduce.matches && !document.hidden) raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  setup();
  draw();
  start();
  addEventListener("resize", () => {
    setup();
    draw();
  });
  addEventListener(
    "pointermove",
    (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = e.pointerType === "mouse";
    },
    { passive: true },
  );
  document.addEventListener("pointerleave", () => (pointer.active = false));
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  reduce.addEventListener("change", () => (reduce.matches ? (stop(), draw()) : start()));
  onTheme.push(draw);
}

/* ---------- Dotted waves ---------- */

function waves(canvas: HTMLCanvasElement) {
  let w = 0;
  let h = 0;
  let ctx: CanvasRenderingContext2D;
  let phase = 0;
  let energy = 0;
  let lastScroll = window.scrollY;
  let visible = false;

  function setup() {
    const r = canvas.getBoundingClientRect();
    w = r.width;
    h = r.height;
    ctx = sizeCanvas(canvas, w, h);
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const rows = small.matches ? 7 : 11;
    const gap = small.matches ? 9 : 7;
    for (let r = 0; r < rows; r++) {
      const t = r / (rows - 1);
      ctx.fillStyle = t < 0.5 ? palette.wave : palette.wave2;
      for (let x = 0; x <= w; x += gap) {
        const amp = h * (0.12 + 0.18 * energy) * (0.6 + 0.4 * Math.sin(r * 0.7));
        const y =
          h * (0.25 + 0.5 * t) +
          Math.sin(x * 0.006 + phase + r * 0.45) * amp +
          Math.sin(x * 0.013 - phase * 0.6 + r) * amp * 0.35;
        const fade = Math.sin((x / w) * Math.PI);
        ctx.globalAlpha = 0.12 + 0.45 * fade * (0.4 + 0.6 * (1 - Math.abs(t - 0.5) * 2));
        ctx.fillRect(x, y, 1.6, 1.6);
      }
    }
    ctx.globalAlpha = 1;
  }

  let raf = 0;
  const frame = () => {
    raf = 0;
    phase += 0.004 + energy * 0.05;
    energy *= 0.94;
    draw();
    if (energy > 0.01 && visible && !document.hidden) raf = requestAnimationFrame(frame);
  };
  const kick = () => {
    if (!raf && visible && !reduce.matches && !document.hidden) raf = requestAnimationFrame(frame);
  };

  setup();
  draw();
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) {
      energy = Math.max(energy, 0.3);
      kick();
    }
  }).observe(canvas);
  addEventListener(
    "scroll",
    () => {
      const dy = Math.abs(window.scrollY - lastScroll);
      lastScroll = window.scrollY;
      energy = Math.min(1, energy + dy / 400);
      kick();
    },
    { passive: true },
  );
  addEventListener("resize", () => {
    setup();
    draw();
  });
  onTheme.push(draw);
}

// Start after the page has settled, so the motion never delays first paint
// or input.
const begin = () => {
  constellation();
  document.querySelectorAll<HTMLCanvasElement>("canvas[data-waves]").forEach(waves);
};
if ("requestIdleCallback" in window) requestIdleCallback(begin, { timeout: 1500 });
else setTimeout(begin, 300);
