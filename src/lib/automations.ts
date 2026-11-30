// Workflow automation patterns for /work/automations/. Each one is drawn as a
// workflow canvas by WorkflowDiagram.astro and listed, step by step, as its
// text alternative. Every name is generic: no accounts, addresses, numbers,
// sheet, folder or chat ids, and no credentials.

export type IconName =
  | "chat" | "download" | "scan" | "braces" | "grid" | "cloud" | "agent" | "model" | "memory"
  | "parser" | "form" | "mail" | "database" | "hash" | "sms" | "switch" | "mic" | "inbox"
  | "calendar" | "calendarPlus" | "send" | "plug" | "globe" | "play" | "graph" | "bolt";

/** Node colour family: trigger, a plain step, logic, AI, data or an outgoing message. */
export type NodeKind = "trigger" | "action" | "logic" | "ai" | "data" | "send";

/** A sub-node hangs below an AI node on one of its ports, as on a workflow canvas. */
export type Port = "model" | "memory" | "parser" | "tool";

export interface SubNode {
  label: string;
  icon: IconName;
  port: Port;
  /** Drawn dashed and marked "off by default". */
  off?: boolean;
}

export interface FlowNode {
  id: string;
  label: string;
  /** The node type, shown small under the label. */
  type: string;
  icon: IconName;
  kind: NodeKind;
  /** Position along the flow (0 is the trigger). */
  step: number;
  /** Lane across the flow; 0.5 sits between lanes 0 and 1. */
  lane: number;
  /** AI nodes are drawn wide, with ports and sub-nodes. */
  subs?: SubNode[];
  /** What the step does, for the text alternative. */
  does: string;
  /** Groups nodes into a named branch in the text alternative. */
  branch?: string;
}

export interface FlowEdge {
  from: string;
  to: string;
  label?: string;
}

export interface Workflow {
  id: string;
  kicker: string;
  title: string;
  summary: string;
  /** A concise label for the diagram's role="img". */
  label: string;
  nodes: FlowNode[];
  edges: FlowEdge[];
  saves: string;
  safety: string[];
}

const chain = (...ids: string[]): FlowEdge[] => ids.slice(1).map((to, i) => ({ from: ids[i], to }));

export const workflows: Workflow[] = [
  {
    id: "invoice-agent",
    kicker: "Finance",
    title: "Invoice agent",
    summary: "Someone photographs an invoice and sends it in a chat. The workflow reads it, records it and files it, then an agent replies with a short summary.",
    label: "Invoice agent workflow: a chat photo is downloaded, read, parsed, recorded, filed and summarised in a reply.",
    nodes: [
      { id: "photo", label: "Photo arrives", type: "Chat message", icon: "chat", kind: "trigger", step: 0, lane: 0, does: "starts the workflow when a photo of an invoice is sent in a chat." },
      { id: "download", label: "Download the file", type: "Chat file", icon: "download", kind: "action", step: 1, lane: 0, does: "fetches the image from the chat service." },
      { id: "ocr", label: "Read the text", type: "OCR", icon: "scan", kind: "ai", step: 2, lane: 0, does: "turns the image into text." },
      { id: "parse", label: "Parse the fields", type: "Code", icon: "braces", kind: "logic", step: 3, lane: 0, does: "picks out the invoice number, date, total, due date and notes." },
      { id: "row", label: "Append a row", type: "Spreadsheet", icon: "grid", kind: "data", step: 4, lane: 0, does: "adds those fields as a new row in a spreadsheet." },
      { id: "save", label: "Save the original", type: "Cloud storage", icon: "cloud", kind: "data", step: 5, lane: 0, does: "files the original image in cloud storage." },
      {
        id: "agent", label: "Summary agent", type: "AI agent", icon: "agent", kind: "ai", step: 6, lane: 0,
        subs: [
          { label: "Chat model", icon: "model", port: "model" },
          { label: "Short-term memory", icon: "memory", port: "memory" },
        ],
        does: "writes a short summary of the invoice.",
      },
      { id: "reply", label: "Reply with a summary", type: "Chat message", icon: "send", kind: "send", step: 7, lane: 0, does: "sends the summary back to the person who sent the photo." },
    ],
    edges: chain("photo", "download", "ocr", "parse", "row", "save", "agent", "reply"),
    saves: "Nobody types invoice details by hand: a photo becomes a spreadsheet row and a filed original, and the sender knows at once that it has been recorded.",
    safety: [
      "The reply goes only to the person who sent the photo. The workflow records invoices; it never pays them.",
      "Chat, spreadsheet and storage credentials sit in the platform's credential vault, never in the workflow itself.",
      "Only the fields the spreadsheet needs are extracted, and the original is kept in a folder with restricted access.",
    ],
  },
  {
    id: "client-onboarding",
    kicker: "Sales and service",
    title: "Client onboarding",
    summary: "A new client fills in a form. Two agents start at once: one drafts and polishes a welcome email, the other writes a client profile for the client database.",
    label: "Client onboarding workflow: a form starts two parallel branches, a welcome email and a client profile.",
    nodes: [
      { id: "form", label: "Form submitted", type: "Form trigger", icon: "form", kind: "trigger", step: 0, lane: 0.5, does: "starts the workflow when a new client sends their name, email, company, industry and goals. The two branches below then run at the same time." },
      {
        id: "writer", label: "Welcome email writer", type: "AI agent", icon: "agent", kind: "ai", step: 1, lane: 0, branch: "Welcome email",
        subs: [
          { label: "Chat model", icon: "model", port: "model" },
          { label: "Structured output parser", icon: "parser", port: "parser" },
        ],
        does: "drafts a welcome email from the form answers, returned in a fixed structure.",
      },
      {
        id: "polish", label: "Polish the email", type: "Language model", icon: "model", kind: "ai", step: 2, lane: 0, branch: "Welcome email",
        subs: [{ label: "Chat model", icon: "model", port: "model" }],
        does: "uses a second model to refine the tone and wording.",
      },
      { id: "send", label: "Send the welcome email", type: "Email", icon: "mail", kind: "send", step: 3, lane: 0, branch: "Welcome email", does: "sends the email to the new client." },
      {
        id: "profile", label: "Client profile writer", type: "AI agent", icon: "agent", kind: "ai", step: 1, lane: 1, branch: "Client profile",
        subs: [
          { label: "Chat model", icon: "model", port: "model" },
          { label: "Structured output parser", icon: "parser", port: "parser" },
        ],
        does: "writes a structured profile of the client from the same answers.",
      },
      { id: "db", label: "Add to client database", type: "Database", icon: "database", kind: "data", step: 2, lane: 1, branch: "Client profile", does: "saves the profile as a new client record." },
    ],
    edges: [{ from: "form", to: "writer" }, { from: "form", to: "profile" }, ...chain("writer", "polish", "send"), { from: "profile", to: "db" }],
    saves: "A new client hears from you while their interest is fresh, and the team starts with a tidy profile instead of copying answers from a form.",
    safety: [
      "Where the first impression matters, the welcome email can wait for a person to approve it before it is sent.",
      "Email and database credentials sit in the platform's credential vault.",
      "The form asks only for what onboarding needs, and the structured parser keeps the profile to known fields.",
    ],
  },
  {
    id: "support-triage",
    kicker: "Support",
    title: "Support form triage",
    summary: "A message arrives through a contact form. An agent reads it and posts a clear, formatted summary to the team's chat, so the right person picks it up.",
    label: "Support form triage workflow: a contact form goes to an AI agent, which posts a summary to the team chat.",
    nodes: [
      { id: "contact", label: "Contact form", type: "Form trigger", icon: "form", kind: "trigger", step: 0, lane: 0, does: "starts the workflow when someone sends the contact form." },
      {
        id: "triage", label: "Triage agent", type: "AI agent", icon: "agent", kind: "ai", step: 1, lane: 0,
        subs: [
          { label: "Chat model", icon: "model", port: "model" },
          { label: "Send SMS", icon: "sms", port: "tool", off: true },
        ],
        does: "reads the message and writes a formatted summary. It has an optional text-message tool, which is off by default.",
      },
      { id: "post", label: "Post to team chat", type: "Team chat", icon: "hash", kind: "send", step: 2, lane: 0, does: "posts the summary to the team's support channel." },
    ],
    edges: chain("contact", "triage", "post"),
    saves: "No one has to watch a shared inbox: every enquiry reaches the team in one place, already summarised.",
    safety: [
      "The summary goes only to the team. Replies to the sender are written and approved by a person.",
      "The text-message tool stays off unless the team turns it on, and the chat credentials sit in the platform's credential vault.",
      "The summary carries what the team needs to act, not the sender's full details.",
    ],
  },
  {
    id: "voice-assistant",
    kicker: "Personal assistant",
    title: "Voice and text assistant",
    summary: "A message arrives in a chat, typed or spoken. Voice notes are transcribed first; then an agent with email and calendar tools does what was asked and replies.",
    label: "Voice and text assistant workflow: text goes straight to an agent, voice is transcribed first; the agent uses email and calendar tools and replies.",
    nodes: [
      { id: "msg", label: "Message arrives", type: "Chat message", icon: "chat", kind: "trigger", step: 0, lane: 0, does: "starts the workflow when a message arrives in a chat." },
      { id: "switch", label: "Text or voice?", type: "Switch", icon: "switch", kind: "logic", step: 1, lane: 0, does: "sends text straight to the agent and voice notes to be transcribed." },
      { id: "voice", label: "Download the voice note", type: "Chat file", icon: "download", kind: "action", step: 2, lane: 1, branch: "Voice only", does: "fetches the recording from the chat service." },
      { id: "transcribe", label: "Transcribe", type: "Speech to text", icon: "mic", kind: "ai", step: 3, lane: 1, branch: "Voice only", does: "turns the recording into text." },
      {
        id: "assistant", label: "Assistant agent", type: "AI agent", icon: "agent", kind: "ai", step: 4, lane: 0,
        subs: [
          { label: "Chat model", icon: "model", port: "model" },
          { label: "Read unread email", icon: "inbox", port: "tool" },
          { label: "Send email", icon: "mail", port: "tool" },
          { label: "List calendar events", icon: "calendar", port: "tool" },
          { label: "Create an event", icon: "calendarPlus", port: "tool" },
        ],
        does: "receives the typed text or the transcript, works out what was asked and uses its tools to do it.",
      },
      { id: "answer", label: "Reply in chat", type: "Chat message", icon: "send", kind: "send", step: 5, lane: 0, does: "sends the agent's answer back in the chat." },
    ],
    edges: [
      { from: "msg", to: "switch" },
      { from: "switch", to: "assistant", label: "text" },
      { from: "switch", to: "voice", label: "voice" },
      ...chain("voice", "transcribe", "assistant"),
      { from: "assistant", to: "answer" },
    ],
    saves: "Email and calendar chores happen from a quick message or a voice note on the move, without opening an inbox or a calendar.",
    safety: [
      "Sending an email or creating an event can ask for a person's approval in the chat before the tool runs.",
      "Email, calendar and chat credentials sit in the platform's credential vault, with the narrowest scopes that work.",
      "Personal data stays to a minimum: the workflow does not store recordings, and the agent reads only unread messages, not the whole mailbox.",
    ],
  },
];

/** Shorter patterns, shown as cards without a full diagram. */
export const moreAutomations: { title: string; icon: IconName; text: string; saves: string }[] = [
  {
    title: "Calendar MCP server",
    icon: "plug",
    text: "A workflow that serves calendar tools over the Model Context Protocol, so any MCP-aware assistant can list, find and create events.",
    saves: "One set of calendar tools for every assistant, instead of a new integration for each.",
  },
  {
    title: "Website chatbot",
    icon: "globe",
    text: "A chat window on a website, backed by an agent that answers from approved content and hands over to a person when it should.",
    saves: "Common questions are answered at any hour, and the team sees the ones that need them.",
  },
  {
    title: "Video to social posts",
    icon: "play",
    text: "Paste a video link; the workflow fetches the transcript and drafts posts for each social channel, ready for a person to edit and publish.",
    saves: "A first draft for every channel in minutes, while a person keeps the final say.",
  },
  {
    title: "Workflow dependency graph",
    icon: "graph",
    text: "Reads the workflows on a platform and maps which ones call which sub-workflows, as a graph the team can explore.",
    saves: "You see what a change will touch before you make it.",
  },
];
