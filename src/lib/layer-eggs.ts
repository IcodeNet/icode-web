// The layer eggs: an agent and a RAG system, each described from the outside
// in. One entry per shell; the last entry is the core. The same text feeds
// the 3D stage and the ordered list beside it.

/** A design-token colour name (--ic-color-<tone>) used for a layer's enamel. */
export type EggTone = "info" | "danger" | "success" | "accent" | "focus" | "warning";

export interface EggLayer {
  id: string;
  title: string;
  does: string;
  help: string;
  /** Slug of the service page that covers this layer. */
  service: string;
  tone: EggTone;
}

export interface Egg {
  id: "agent" | "rag";
  title: string;
  intro: string;
  /** Text alternative for the stage. */
  label: string;
  /** What sits at the centre: a cut gem, or a stack of documents. */
  core: "gem" | "stack";
  layers: EggLayer[];
  /** The ring that wraps every layer. */
  halo: { title: string; does: string; help: string; service: string };
}

export const eggs: Record<Egg["id"], Egg> = {
  agent: {
    id: "agent",
    title: "What is an agent?",
    intro: "An agent is a language model wrapped in layers that let it act safely in your systems. Open the egg one shell at a time, from the conversation on the outside to the model at the centre.",
    label: "A jewelled egg that opens shell by shell, one for each layer of an agent, with a ring around it for evaluation and observability.",
    core: "gem",
    layers: [
      {
        id: "conversation",
        title: "The conversation",
        does: "People meet the agent where they already work: a chat window, a voice line, Teams or email. This layer turns what someone says into a request the rest of the system can act on, and brings the reply back to the same place.",
        help: "We connect the agent to the channels your people already use, with one conversation history behind them.",
        service: "ai-product-engineering",
        tone: "info",
      },
      {
        id: "guardrails",
        title: "Guardrails and policy",
        does: "Before anything else runs, the agent checks who is asking and what they are allowed to do. Content safety screens what goes in and what comes out. Steps that cannot be undone wait for a person to approve them.",
        help: "We turn your policies into checks that run on every request, tie them to your identity provider, and place approval gates where a mistake would matter.",
        service: "agents-and-mcp",
        tone: "danger",
      },
      {
        id: "orchestrator",
        title: "The orchestrator",
        does: "The orchestrator breaks a request into steps and decides what handles each one: a tool, a specialist sub-agent or a person. It keeps the state of the job, so a long task can pause, resume and show how far it has got.",
        help: "We design the orchestration with you: which steps follow a fixed workflow, which are left to the model, and where a person takes over.",
        service: "agents-and-mcp",
        tone: "success",
      },
      {
        id: "tools",
        title: "Tools and MCP servers",
        does: "Tools are how the agent acts on your systems: looking up an order, raising a ticket, booking a slot. Each one sits behind an MCP server with a typed contract and its own permissions, so the agent can do only what that tool allows.",
        help: "We build MCP servers for your systems with the narrowest access that does the job, and test each tool on its own before an agent calls it.",
        service: "agents-and-mcp",
        tone: "accent",
      },
      {
        id: "memory",
        title: "Memory and knowledge",
        does: "Memory holds what this conversation has agreed. Knowledge comes from your own documents, retrieved when a step needs it, so answers rest on your sources and not on what the model happens to remember.",
        help: "We build the retrieval over your documents, and keep memory scoped, open to inspection and simple to clear.",
        service: "rag-and-knowledge-systems",
        tone: "focus",
      },
      {
        id: "model",
        title: "The model",
        does: "At the centre is a language model. It reads the request, the retrieved passages and the tool results, then writes the next step or the reply. Every layer around it exists to give it the right context and to check what it produces.",
        help: "We compare candidate models on your own tasks, and keep the model replaceable so a better one can take its place.",
        service: "ai-strategy-and-enablement",
        tone: "accent",
      },
    ],
    halo: {
      title: "Evaluation and observability",
      does: "Traces record each step, tool call and decision. Evals show whether a change makes the agent better or worse, and the cost of each request is tracked.",
      help: "We wire in tracing from the first slice and put an eval gate in your release pipeline.",
      service: "evaluation-and-observability",
    },
  },
  rag: {
    id: "rag",
    title: "What is RAG?",
    intro: "Retrieval-augmented generation answers a question from your own documents and shows where the answer comes from. Open the egg from the question on the outside to the documents at the centre.",
    label: "A jewelled egg that opens shell by shell, one for each stage of a RAG system, with a ring around it for evaluation.",
    core: "stack",
    layers: [
      {
        id: "question",
        title: "The question",
        does: "It starts with a question in someone's own words. The system tidies it, works out what is being asked, and checks that it is in scope before any search runs.",
        help: "We gather real questions from your people, then use them to shape the system and to test it.",
        service: "rag-and-knowledge-systems",
        tone: "info",
      },
      {
        id: "retrieval",
        title: "Retrieval",
        does: "The question is matched against an index of your content. Keyword search finds exact terms such as names and codes. Vector search finds passages that mean the same thing in different words. Hybrid search runs both and merges the results.",
        help: "We set up the index and hybrid search, and measure how well they find the right passages for your own questions.",
        service: "rag-and-knowledge-systems",
        tone: "success",
      },
      {
        id: "ranking",
        title: "Ranking and filtering",
        does: "The candidates are ranked again so the most useful passages come first. Filters remove anything the person asking may not see, and anything out of date or replaced.",
        help: "We carry your existing permissions into the index, so people are shown only passages they could open themselves.",
        service: "rag-and-knowledge-systems",
        tone: "warning",
      },
      {
        id: "grounding",
        title: "Grounding",
        does: "The best passages go to the model with the question and a clear instruction: answer from these, and say so when they do not hold the answer. What goes into the prompt decides what can come out.",
        help: "We write prompts that keep the model to the evidence and let it decline when the evidence is thin.",
        service: "rag-and-knowledge-systems",
        tone: "danger",
      },
      {
        id: "answer",
        title: "The answer, with citations",
        does: "The model writes an answer and marks which passage supports each claim. The reader can open the source and check it, which is what makes the answer usable at work.",
        help: "We build the answer view with citations that open at the right passage, and test that answers stay grounded.",
        service: "evaluation-and-observability",
        tone: "focus",
      },
      {
        id: "documents",
        title: "Your documents, chunked and indexed",
        does: "At the centre are your documents. They are split into passages that keep their headings and their meaning, embedded, and stored in an index with their access fields. Every layer above depends on how well this is done.",
        help: "We build the ingestion pipeline on your real documents and keep the index current as they change.",
        service: "rag-and-knowledge-systems",
        tone: "accent",
      },
    ],
    halo: {
      title: "Evaluation",
      does: "A labelled set of questions shows whether retrieval finds the right passages and whether answers stay grounded. Traces tie each answer back to what was retrieved.",
      help: "We build the labelled set with your experts and run it on every change.",
      service: "evaluation-and-observability",
    },
  },
};

// The egg's shape, shared by the 3D stage and the static poster.
// t runs from 0 at the top to PI at the bottom; the result is the radius and
// height of the profile that is turned around the vertical axis.
export const EGG = { a: 1.3, b: 1, taper: 0.17, seam: 0.44 * Math.PI, top: 0.1 * Math.PI, bottom: 0.92 * Math.PI, strands: 10, rowsTop: 3, rowsBottom: 5 };
export const profile = (t: number): [number, number] => [EGG.b * Math.sin(t) * (1 - EGG.taper * Math.cos(t)), EGG.a * Math.cos(t)];

/** Lattice rows of one half: the angles t where the gold strands cross. */
export function rows(half: "top" | "bottom"): number[] {
  const [from, to, n] = half === "top" ? [EGG.top, EGG.seam, EGG.rowsTop] : [EGG.seam, EGG.bottom, EGG.rowsBottom];
  return Array.from({ length: n + 1 }, (_, j) => from + ((to - from) * j) / n);
}
/** The angle around the axis of crossing i on global row j. */
export const phiAt = (i: number, j: number) => ((2 * i + j) * Math.PI) / EGG.strands;

/** Darken or keep a colour so it reads as deep enamel: scale to a low luminance. */
export function enamel(rgb: [number, number, number], target = 0.085): [number, number, number] {
  const lin = rgb.map((c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  const lum = 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
  const k = Math.min(1, target / Math.max(lum, 1e-4));
  return lin.map((c) => {
    const v = c * k;
    return Math.round(255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055));
  }) as [number, number, number];
}
/** Parse a token value written as #rgb or #rrggbb. */
export function hex(value: string): [number, number, number] {
  let h = value.trim().replace("#", "");
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  const n = parseInt(h.slice(0, 6), 16);
  return Number.isNaN(n) ? [128, 128, 128] : [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** A fixed pseudo-random choice in 0..1 for a lattice cell, the same in the poster and the 3D stage. */
export const pick = (i: number, j: number, salt: number) => {
  const v = Math.sin(i * 127.1 + j * 311.7 + salt * 74.7) * 43758.5453;
  return v - Math.floor(v);
};

/** The graph mark of the iCode logo, in the coordinates of src/components/Logo.astro (keep the two in step). It crowns the outer shell. */
export const LOGO = {
  stem: [32, 12, 32, 54],
  branch: [32, 33, 50, 22],
  node: { x: 32, y: 12, r: 7 },
  open: { x: 50, y: 22, r: 4 },
  blocks: [[25, 27, 14, 12, 4], [25, 45, 14, 13, 4]],
  stroke: 3,
  base: 58,
  /** Size of one logo unit on the egg, where the egg is 2.6 tall: the crown stands about 1.3 high. */
  scale: 0.025,
} as const;
