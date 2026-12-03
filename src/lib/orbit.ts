// The technology orbit around the AI head in the homepage hero: each badge names a technology
// and links to the page that shows our work with it. The accessible name of
// each badge is "<label>: <detail>".
import { serviceBySlug, workBySlug } from "./content";

export interface OrbitBadge {
  label: string;
  detail: string;
  /** Site-relative path, without the base path. */
  path: string;
}

// Work pages with their own file in src/pages/work/ rather than a case study entry.
const workPages = new Set(["automations"]);
const work = (slug: string) => {
  if (!workBySlug(slug) && !workPages.has(slug)) throw new Error(`orbit: no work page for ${slug}`);
  return `/work/${slug}/`;
};
const service = (slug: string) => {
  if (!serviceBySlug(slug)) throw new Error(`orbit: no service page for ${slug}`);
  return `/services/${slug}/`;
};

// The longest label sits between the two shortest, so neighbours never
// crowd each other as the ring turns on a narrow screen.
export const orbitBadges: OrbitBadge[] = [
  { label: "n8n", detail: "n8n workflows", path: work("automations") },
  { label: "LLM from scratch", detail: "Homer AI course", path: work("homer-ai") },
  { label: "EIP", detail: "Engineering Intelligence Platform", path: work("engineering-intelligence-platform") },
  { label: "Claude", detail: "iCode HQ", path: work("icode-hq") },
  { label: "AI agents", detail: "AI Software Factory", path: service("ai-software-factory") },
  { label: "Langfuse", detail: "Jeves", path: work("jeves") },
  { label: "Azure AI", detail: "Ask Byron", path: work("ask-byron") },
  { label: "Training", detail: "Icode Workshop", path: work("icode-workshop") },
];

/** The orbit's shape, shared by the static layout and the moving one. */
export const ORBIT = {
  /** Tilt of the orbit's long axis on screen, in radians (negative lifts the right side). */
  roll: -0.16,
  /** One turn takes this many seconds. */
  period: 64,
  /** Badge scale and opacity at the back (the front is 1). */
  backScale: 0.74,
  backOpacity: 0.62,
  /** The ellipse's height as a share of its width: a wide, flat ring. */
  flat: 0.3,
  /** On a narrow stage (under 30em wide) the ring is a little deeper, so the badges do not crowd. */
  flatNarrow: 0.75,
  /** The head is raised this share of its height above the ring's centre, so the ring meets it at chin height. */
  drop: 0.22,
};

/** Where badge i of n sits when the orbit has turned by `turn` radians: x and y in -1..1 of the ellipse, depth -1 (back) to 1 (front). */
export function orbitPoint(i: number, n: number, turn: number) {
  const a = turn + (2 * Math.PI * i) / n;
  const ex = Math.cos(a), ey = Math.sin(a);
  const c = Math.cos(ORBIT.roll), s = Math.sin(ORBIT.roll);
  return { x: ex * c - ey * s, y: ex * s + ey * c, depth: ey };
}

/** Scale and opacity for a depth of -1 (back) to 1 (front). */
export function orbitLook(depth: number) {
  const k = (depth + 1) / 2;
  return { scale: ORBIT.backScale + (1 - ORBIT.backScale) * k, opacity: ORBIT.backOpacity + (1 - ORBIT.backOpacity) * k };
}

/** Stacking order for a depth of -1 (back) to 1 (front): 0 to 4 behind the head (which sits at 5), 6 to 10 in front. */
export function orbitLayer(depth: number) {
  return depth > 0 ? 6 + Math.round(depth * 4) : Math.round((depth + 1) * 4);
}

/** The moving ring's starting turn: the badges sit 22.5 degrees either side of the front and back centre lines. */
export const ORBIT_START = Math.PI / 2 + Math.PI / 8;
