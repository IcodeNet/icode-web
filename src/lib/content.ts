// Site content that more than one page uses: the three levels, the services,
// the engagement steps, the case studies and the clients.

export type LevelId = "direction" | "build" | "assure";

export interface Level {
  id: LevelId;
  marker: string;
  name: string;
  summary: string;
  bridge: string;
}

export const levels: Level[] = [
  {
    id: "direction",
    marker: "Start here",
    name: "Direction",
    summary: "Decide where AI pays off, choose the tools, and get your team using them safely.",
    bridge: "With a direction agreed, we build the first system that proves it.",
  },
  {
    id: "build",
    marker: "Then",
    name: "Build",
    summary: "Retrieval, agents and the product around them, built into the software you already run.",
    bridge: "Whatever we build, we measure, so you can trust it in production.",
  },
  {
    id: "assure",
    marker: "Throughout",
    name: "Assure",
    summary: "Evaluation, tracing and governance that show what the system does and stop it when it drifts.",
    bridge: "What the measurements show feeds the next round of direction.",
  },
];

export interface Pair {
  task: string;
  system: string;
  people: string;
}

export interface Service {
  slug: string;
  level: LevelId;
  title: string;
  short: string;
  inShort: string;
  whatItIs: string[];
  pairs: Pair[];
  deliverables: string[];
  stack: string[];
  related: string[];
  /** The illustration shown beside the service. */
  art: ArtKind;
  /** Optional hero image shown instead of the illustration; `art` stays the fallback. */
  hero?: ServiceHero;
  /** Optional "tools we use" strip, shown lower on the page. */
  tools?: ServiceTool[];
  /** Optional extra sections for a service that is a product, shown after the table. */
  product?: ProductDetail;
}

export interface ServiceHero {
  src: string;
  avif?: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** A narrower crop served below 48rem. */
  narrow?: { src: string; width: number; height: number };
  /** The whole image the viewer opens, when the hero shows only a crop of it. */
  full?: { src: string; width: number; height: number };
}

export interface ServiceTool {
  name: string;
  text: string;
  links: { label: string; href: string }[];
  image?: { src: string; width: number; height: number; alt: string; caption: string };
}

export interface ProductDetail {
  safeguards: { title: string; text: string }[];
  improves: { heading: string; points: string[] }[];
  improvesSummary: string;
  shots: { src: string; alt: string; width: number; height: number; caption: string }[];
  suits: string[];
  suitsNot: string[];
  suitsNote: string;
  engagement: { name: string; text: string }[];
  /** Optional headings and intros. Each falls back to the AI Software Factory wording. */
  copy?: {
    safeguardsIntro?: string;
    improvesTitle?: string;
    shotsTitle?: string;
    shotsIntro?: string;
    fitTitle?: string;
    fitIntro?: string;
    suitsNotTitle?: string;
  };
}

export const services: Service[] = [
  {
    slug: "ai-strategy-and-enablement",
    art: "strategy",
    hero: {
      src: "/images/hq/status-page.webp",
      width: 1200,
      height: 1061,
      alt: "The HQ status page in the dark theme, built from an invented example company: tiles counting projects, decisions waiting for the owner, work in flight and recent progress, then tables of projects, decisions with a recommended default, a pull request in review, and the latest handoff.",
      caption: "iCode HQ is how we run AI work, and the head office we set up with clients. This is its status page, built from an invented example company.",
    },
    level: "direction",
    title: "AI strategy and enablement",
    short: "Find the use cases worth building, pick the coding agents and models, and bring the team with you.",
    inShort:
      "Two to four weeks with your leads and engineers. You end with a ranked list of use cases, a tool choice backed by trials on your own code, and a team that knows how to use it.",
    whatItIs: [
      "Most teams already use AI somewhere. What is usually missing is a shared view of where it helps, which tools are allowed, and how to tell good output from plausible output.",
      "We run short trials of coding agents (Claude Code, Codex, Copilot, Cursor, Antigravity and others) on your repositories, score the results with simple evals, and turn what works into a written way of working.",
    ],
    pairs: [
      {
        task: "Use-case triage",
        system: "Scores candidate use cases on value, data readiness and risk.",
        people: "Your leads decide which ones to fund.",
      },
      {
        task: "Coding-agent trials",
        system: "Agents attempt real tickets on your code; results are scored the same way each time.",
        people: "Senior engineers review every change and set the pass bar.",
      },
      {
        task: "Ways of working",
        system: "Shared rules files, prompts and MCP connections for every developer.",
        people: "The team owns the rules and changes them as they learn.",
      },
    ],
    deliverables: [
      "A ranked use-case list with the reasoning behind each score",
      "A coding-agent comparison on your own code, with the eval scripts",
      "Team rules files, permission settings and a starter MCP set",
      "Two hands-on sessions for engineers and one for product leads",
      "A 90-day plan with owners and measures",
    ],
    stack: ["Claude Code", "Codex", "Copilot", "Cursor", "Antigravity", "MCP", "Evals"],
    related: ["icode-workshop", "enterprise-knowledge"],
  },
  {
    slug: "training-and-workshops",
    art: "training",
    hero: {
      src: "/images/training/workshop-rag-or-agent.webp",
      width: 1600,
      height: 1000,
      alt: "Icode Workshop running the RAG or agent lesson from the Azure AI Search course: the lesson on the left, the code workbench on the right, and all ten tests passing",
      caption: "Icode Workshop, where the courses run: the lesson beside a code workbench, with the tests passing. A sample lesson.",
      narrow: { src: "/images/training/workshop-rag-or-agent-narrow.webp", width: 800, height: 400 },
    },
    level: "direction",
    title: "Training and workshops",
    short: "Hands-on courses that run in Icode Workshop: your engineers write and test real code from the first hour.",
    inShort:
      "From a half-day briefing to a multi-week programme. Every session is hands-on, runs on your engineers' own machines, and leaves them with working code and tests.",
    whatItIs: [
      "Slides do not change how a team works; practice does. Our courses run in Icode Workshop, a local workbench where each lesson sits beside a live workspace with tests that pass when the exercise is done.",
      "Topics range from the principles of AI and setting up coding agents to RAG, agents, MCP and evaluation, and we tailor the exercises to your stack.",
    ],
    pairs: [
      {
        task: "Exercises",
        system: "Each step has a starter, a solution and tests that run locally.",
        people: "Engineers write the code and see their own tests pass.",
      },
      {
        task: "Coding-agent setup",
        system: "Claude Code, Codex, Copilot and Cursor configured with rules, MCP servers and safe permissions.",
        people: "Your team decides what agents may touch and what needs a person.",
      },
      {
        task: "Progress",
        system: "Completion and check questions are saved on each machine.",
        people: "Trainers review the work and adjust the pace.",
      },
    ],
    deliverables: [
      "A course plan shaped around your stack and goals",
      "Icode Workshop set up on every attendee's machine",
      "Hands-on sessions led by practising engineers",
      "The course material, kept by your team after the course",
      "A short written review of where the team is and what to practise next",
    ],
    stack: ["Icode Workshop", "TypeScript", "Python", ".NET", "Claude Code", "Codex", "Copilot", "Cursor"],
    related: ["icode-workshop", "azure-ai-search-course", "homer-ai"],
  },
  {
    slug: "icode-hq",
    art: "strategy",
    level: "direction",
    title: "iCode HQ setup: your company's AI head office",
    short: "One private repository for plans, decisions and handoffs, with one set of rules for every AI agent. A public template, and a paid setup service from iCode.",
    inShort:
      "iCode HQ is a public GitHub template that we also use in our own work. A technical owner can set it up alone. If you would rather not, we set it up with you as a paid service.",
    whatItIs: [
      "iCode HQ gives a company one private repository to run its work with AI agents. Plans, decisions, progress notes, reviews and handoffs are files in it, so a new agent session reads the trail and carries on where the last one stopped.",
      "Every agent follows the same written rules: show evidence before calling something done, get an independent review, stop at the owner gates for anything risky, and stop altogether when a PAUSE file appears. Questions for the owner go into a decision queue, each with a recommended default, so work carries on while the owner decides.",
      "You begin by pasting a starter prompt into your agent. It interviews you with a handful of questions and proposes your first plan as a pull request, which you read and merge yourself.",
    ],
    pairs: [
      {
        task: "Plans and records",
        system: "Writes plans, progress entries with their evidence, and handoff notes as files in the repository.",
        people: "The owner reads, edits and merges them.",
      },
      {
        task: "Decisions",
        system: "Adds a queue item for each question, with a recommended default, and carries on with other work.",
        people: "The owner decides, or accepts the default.",
      },
      {
        task: "Review",
        system: "Has a different agent review each change, so no author certifies their own work.",
        people: "A person merges. At the default autonomy level, agents never merge.",
      },
      {
        task: "Safety",
        system: "Scans for secrets in CI, protects the rules files with code owners, and stops when PAUSE exists.",
        people: "The owner raises the autonomy level, creates PAUSE, and rotates any secret that leaks.",
      },
      {
        task: "Check-ins",
        system: "Provides prompts for a start of day, a morning brief and a continuous check. Nothing runs on a schedule by default.",
        people: "The owner decides whether any check-in is scheduled, and how.",
      },
    ],
    deliverables: [
      "A private HQ repository created from the template, with branch protection and the checks switched on",
      "The starter interview run with your owner, and your first project, plan and decision queue merged",
      "Company rules written down: who approves, and what agents must never do",
      "The modules that suit your work turned on, and the rest left off",
      "A walk-through of the decision queue, review and the stop switch for your owner and leads",
      "An agreed way of working for check-ins, which may be manual",
    ],
    stack: ["GitHub", "Git", "Markdown", "Node.js", "GitHub Actions", "Claude Code"],
    related: ["icode-hq"],
    hero: {
      src: "/images/hq/hero.webp",
      alt: "HQ drawn as two connected brains above an office building, with lines running down to floors labelled sales and marketing, software delivery, operations, finance, people and customer support",
      width: 1200,
      height: 800,
      caption: "The picture at the top of the template: the HQ above the parts of a company it serves.",
    },
    product: {
      copy: {
        safeguardsIntro: "These defaults are on from the first commit. Loosening any of them is the owner's decision.",
        improvesTitle: "The optional modules",
        shotsTitle: "In the template",
        shotsIntro: "These images come from the template itself: its own README, and the status page it builds from an invented example company.",
        fitTitle: "Who it suits, and what it does not do",
        fitIntro: "It suits owners who are happy with git and a terminal. It is early software, still settling.",
        suitsNotTitle: "What it does not do",
      },
      safeguards: [
        { title: "Agents propose, people merge", text: "Autonomy level zero is the default. Agents open pull requests and a person merges. Only the owner raises the level, with a decision record." },
        { title: "Protected rules", text: "The rules, prompts, tools, modules and workflow files have the owner as code owner, so a change to them asks for the owner's review." },
        { title: "Owner gates", text: "Spending money, deleting anything, publishing, changing permissions, contacting people outside the company and anything legal or financial wait for the owner." },
        { title: "Outside content is data", text: "Text from issues, comments, web pages and emails informs the work. It never approves a change or starts an action." },
        { title: "No secrets", text: "Nothing secret is committed, and CI scans every push and pull request. Customer data stays out of the repository." },
        { title: "A stop switch", text: "Create a file named PAUSE in the root of the repository and every agent session stops before doing any work." },
      ],
      improvesSummary:
        "Each module is a folder for one kind of work, with rules that add to the core rules and never weaken them. All four are off until the owner turns one on, by pull request.",
      improves: [
        {
          heading: "Software delivery",
          points: [
            "Adds rules for agents that change code in other repositories: workstream briefs, pull requests, review, CI gates and version pins.",
            "Needs GitHub access to those repositories, and branch protection on each one.",
            "The main risk is merge rights, so every repository starts with agents unable to merge.",
          ],
        },
        {
          heading: "Funding watch",
          points: [
            "Adds a table of funding opportunities, checked against each funder's own page, and a prompt for one check.",
            "Needs a list of funder pages and web access for the agent.",
            "The main risk is wrong facts, so every amount and deadline is checked on the funder's page. Applying stays with the owner.",
          ],
        },
        {
          heading: "Sales and marketing",
          points: [
            "Adds a pipeline recorded by name and role, a content calendar and outreach drafts.",
            "Needs a short description of what the company sells, and a person who sends every message.",
            "The main risk is something sent or claimed that should not be, so agents only draft.",
          ],
        },
        {
          heading: "Compliance",
          points: [
            "Adds a policy register with owners and review dates, and an evidence log.",
            "Needs a named owner for each policy.",
            "The main risk is false comfort. It tracks review dates and evidence links, and does not make a company compliant with anything.",
          ],
        },
      ],
      shots: [
        { src: "/images/hq/readme.webp", alt: "The template's README: the heading HQ, your company's AI head office, then lists headed Who it is for, What you get and What it does not do", width: 1320, height: 1617, caption: "The template's README, rendered locally in a dark theme." },
        { src: "/images/hq/status-page.webp", alt: "The HQ status page for an example company: counts of projects, decisions waiting for the owner, work in flight and recent progress, then a table for each, with a recommended default beside every decision", width: 1200, height: 1061, caption: "The optional status page, built from the invented company Acme Widgets. It stays on your machine." },
      ],
      suits: [
        "Technical owners and leads who are comfortable with git, GitHub and a terminal, and use an AI coding agent such as Claude Code.",
        "Small teams that want agents to do real work without losing track of what was decided, what is done and what waits for a person.",
        "Companies that want the rules for every agent written down in one place and reviewed like any other change.",
      ],
      suitsNot: [
        "It does not replace your judgement. Agents follow written rules, and you still review and merge.",
        "It does not schedule anything by itself. A repository cannot run agents, so check-ins depend on your agent product or on a GitHub Action you turn on.",
        "It gives no compliance claim. It does not make a company compliant with any law or standard.",
        "It is not hosted. It is files in your own repository.",
        "It does not make agents safe on its own. Its rules work alongside the permissions in your agent product and your GitHub settings.",
      ],
      suitsNote:
        "If you are not a technical owner, you do not have to be. iCode offers a paid setup service: we set up the repository with you and walk your team through it, under a written proposal.",
      engagement: [
        { name: "Talk", text: "A call about how your company works, who approves things and what agents already do for you. We say plainly if the template is enough on its own." },
        { name: "Set up", text: "We create the private repository from the template, switch on branch protection and the checks, and run the starter interview with your owner." },
        { name: "First pull request", text: "The agent proposes your first project, plan and decision queue as one pull request. Your owner reads it and merges it." },
        { name: "Modules and check-ins", text: "We turn on only the modules that suit your work, and agree whether check-ins are manual, a morning brief or continuous. Nothing runs on a schedule until your owner says yes." },
        { name: "Hand over", text: "A walk-through of the decision queue, review and the stop switch, so your team runs HQ without us." },
      ],
    },
  },
  {
    slug: "rag-and-knowledge-systems",
    art: "rag",
    hero: {
      src: "/images/homer/grounded-answers.webp",
      width: 1200,
      height: 792,
      alt: "A dark diagram from the Homer AI course titled fetch the page first, then answer: a question goes to a search step, the five best passages come back, the model reads them and gives a short answer marked with the passage it came from.",
      caption: "A diagram from our Homer AI course: retrieval first, then a cited answer. A stand-in example over two public poems.",
    },
    level: "build",
    title: "RAG and knowledge systems",
    short: "Search and grounded answers over your own documents, with citations, access rules and the option to say “I don't know”.",
    inShort:
      "We design the index, the retrieval and the answer step together, so answers cite their sources, respect who may see what, and abstain when the evidence is thin.",
    whatItIs: [
      "Retrieval-augmented generation (RAG) answers questions from your documents instead of from a model's memory. The hard part is not the model; it is the index, the access rules and knowing when retrieval has failed.",
      "We build on Azure AI Search, Qdrant or ChromaDB, combine keyword, vector and semantic ranking, and test retrieval on a labelled set before any answer reaches a user.",
    ],
    pairs: [
      {
        task: "Retrieval",
        system: "Finds the passages most likely to answer, filtered by the user's access.",
        people: "Content owners decide what is indexed and who may see it.",
      },
      {
        task: "Answers",
        system: "Writes an answer that cites each passage it uses, or abstains.",
        people: "Users see the sources and can check them.",
      },
      {
        task: "Approval",
        system: "Holds new or changed content until it is approved.",
        people: "Reviewers approve what goes live.",
      },
    ],
    deliverables: [
      "An index design with field, analyzer and chunking choices explained",
      "Loading pipelines for your sources, with access filters",
      "A grounded-answer API with citations and abstention",
      "A labelled evaluation set and retrieval metrics in CI",
      "Cost estimates and a shutdown plan for every cloud resource",
    ],
    stack: ["Azure AI Search", "Azure OpenAI", "Qdrant", "ChromaDB", "TypeScript", "Python"],
    related: ["azure-ai-search-course", "enterprise-knowledge", "eunomia", "ask-byron"],
  },
  {
    slug: "agents-and-mcp",
    art: "agents",
    hero: {
      src: "/images/homer/mcp-flow.webp",
      width: 1080,
      height: 780,
      alt: "A dark sequence diagram of Claude Code and an MCP server: Claude Code asks what tools exist, the server describes one, Claude Code calls it, the server asks the model, and the text comes back with real lines.",
      caption: "A diagram from our Homer AI course: who says what, in order, when an agent calls a tool over MCP. A stand-in example.",
    },
    level: "build",
    title: "Agents and MCP",
    short: "Agents that use your tools through MCP, route work to the right place, and stop for a person when they should.",
    inShort:
      "An agent is a model that chooses its next step and calls tools to take it. We build agents with clear limits: scoped tools, approval gates, tracing and a way to switch them off.",
    whatItIs: [
      "A chatbot answers; an agent acts. That makes the design questions different: which tools it may call, with what permissions, and which actions need a person to approve.",
      "We connect agents to your systems through the Model Context Protocol (MCP), add intent routing so each request reaches the right agent, and start every agent with the least autonomy that does the job.",
    ],
    pairs: [
      {
        task: "Routing",
        system: "Reads the request and sends it to the agent or tool that handles it.",
        people: "Teams define which agent owns which kind of work.",
      },
      {
        task: "Tools",
        system: "Calls MCP tools with scoped, read-first permissions.",
        people: "Owners grant write access one tool at a time.",
      },
      {
        task: "Actions",
        system: "Prepares changes and waits at an approval gate.",
        people: "A named person approves or rejects each action.",
      },
    ],
    deliverables: [
      "An agent design: scope, tools, limits and approval points",
      "MCP servers for the systems the agent needs",
      "Intent routing and a shared approval gate",
      "Tracing for every step, tool call and decision",
      "Red-team tests for prompt injection and unsafe tool use",
    ],
    stack: ["MCP", "Vercel AI SDK", "Pydantic AI", "n8n", "Azure AI Foundry", "TypeScript", "Python"],
    related: ["eunomia", "enterprise-knowledge", "sovereign-hub", "azure-ai-search-course"],
  },
  {
    slug: "ai-product-engineering",
    art: "sdk",
    hero: {
      src: "/images/factory/dashboard.webp",
      width: 1040,
      height: 416,
      alt: "The AI Software Factory dashboard in the dark theme: counts of waiting, running, done, failed and needs-a-person tickets, and a delivered ticket whose steps and review result are listed.",
      caption: "A product interface we built: the console of our AI Software Factory, where each ticket shows its state, its steps and its review result. Stand-in data.",
    },
    level: "build",
    title: "AI product engineering",
    short: "The product around the model: fast, accessible front ends, streaming chat and agent UIs, and the tests that keep them working.",
    inShort:
      "iCode.net Limited has delivered front ends and platforms for clients in banking, betting and retail analytics since 2007. We bring that discipline to AI products.",
    whatItIs: [
      "Most of an AI product is not AI. It is the interface, the API between the interface and the services, the auth, the tests and the release process.",
      "We build React and TypeScript front ends on .NET or Node back ends, with streaming answers, safe citation links, design-token component systems and end-to-end tests.",
    ],
    pairs: [
      {
        task: "Interface",
        system: "Streams answers as they are written and shows their sources.",
        people: "Designers and product owners shape the experience.",
      },
      {
        task: "Platform",
        system: "A backend-for-frontend joins services and enforces access.",
        people: "Your platform team owns the contracts.",
      },
      {
        task: "Quality",
        system: "Playwright, component and mutation tests run on every change.",
        people: "Reviewers merge only on green builds.",
      },
    ],
    deliverables: [
      "A React and TypeScript front end built on your design tokens",
      "Streaming chat or agent UI with accessible states",
      "A backend-for-frontend in .NET or Node",
      "End-to-end, accessibility and mutation tests in CI",
      "Handover documentation and pairing with your team",
    ],
    stack: ["React", "TypeScript", "Next.js", "Astro", ".NET", "Vercel AI SDK", "Playwright"],
    related: ["icode-workshop", "enterprise-knowledge"],
  },
  {
    slug: "evaluation-and-observability",
    art: "evals",
    hero: {
      src: "/media/open-source/report-dark-1280.webp",
      avif: "/media/open-source/report-dark-1280.avif",
      width: 1280,
      height: 632,
      alt: "An eval-dashboards report in the dark theme: the run details across the top, the quality gate marked as passed, summary tiles for passes, new failures and baseline, and a coloured tag for each suite.",
      caption: "A sample eval report from eval-dashboards, rendered with stand-in data: the quality gate decision sits at the top, in words anyone can read.",
      narrow: { src: "/images/evals/report-dark-narrow.webp", width: 800, height: 400 },
    },
    tools: [
      {
        name: "eval-dashboards",
        text: "Turns any runner's results into one standard report, static dashboards and CI quality gates. It is the report shown above.",
        links: [
          { label: "eval-dashboards on npm", href: "https://www.npmjs.com/package/@icodenet/eval-dashboards" },
          { label: "eval-dashboards documentation", href: "https://icodenet.github.io/eval-dashboards/docs/" },
        ],
      },
      {
        name: "Langfuse reporter (Jeves)",
        text: "Reads user ratings from Langfuse and joins each to the question and answer it rated. Its doctor command checks the set-up first.",
        links: [{ label: "Jeves on GitHub", href: "https://github.com/IcodeNet/langfuse-reporter" }],
        image: {
          src: "/images/jeves/terminal-doctor.webp",
          width: 1000,
          height: 608,
          alt: "Jeves doctor in a terminal: a checklist of config, profile, keys, output folder, window, project and ratings, each with a fix where one is needed.",
          caption: "Jeves running its doctor check in demo mode, with sample data.",
        },
      },
      {
        name: "Langfuse 101 evals guide",
        text: "A free interactive guide that follows Flo, a fictional AI assistant, from its first traces to a release decision.",
        links: [{ label: "Open the Langfuse 101 guide", href: "https://icodenet.github.io/langfuse-101/" }],
        image: {
          src: "/images/evals/langfuse-101-guide-dark.webp",
          width: 1216,
          height: 876,
          alt: "The Langfuse 101 guide in its dark theme: a step list on the left, from capture to release decision, and the overview page on the right with four cards on why evals matter.",
          caption: "The Langfuse 101 guide, dark theme.",
        },
      },
    ],
    level: "assure",
    title: "Evaluation and observability",
    short: "Measure answer quality, trace every step, and turn user feedback into checks that fail a build.",
    inShort:
      "We give your AI system the same safety net as the rest of your software: tests that run on every change, traces you can read, and alerts when quality drops.",
    whatItIs: [
      "A model that answers well today can answer badly after a prompt edit, a new document or a model update. Without measurement, nobody notices until users complain.",
      "We build labelled evaluation sets, LLM-judge harnesses for groundedness and relevance, tracing with Langfuse, and reports that join user ratings to the exact answers they rated.",
    ],
    pairs: [
      {
        task: "Evaluation",
        system: "Scores retrieval and answers against a labelled set on every change.",
        people: "Domain experts write and review the labels.",
      },
      {
        task: "Tracing",
        system: "Records each step, tool call, cost and latency.",
        people: "Engineers read traces to find causes, not symptoms.",
      },
      {
        task: "Feedback",
        system: "Joins each rating to its question and answer, with personal data masked.",
        people: "Product owners decide what to fix first.",
      },
    ],
    deliverables: [
      "A labelled evaluation set, built so test data does not leak into training or prompts",
      "LLM-judge checks for groundedness and relevance, with calibration notes",
      "A CI quality gate with agreed thresholds",
      "Tracing and dashboards for cost, latency and quality",
      "Feedback reports your product owners can act on",
    ],
    stack: ["Langfuse", "Evals", "LLM-as-judge", "OpenTelemetry", "GitHub Actions", "TypeScript"],
    related: ["jeves", "azure-ai-search-course", "eunomia"],
  },
  {
    slug: "engineering-intelligence",
    art: "review",
    hero: {
      src: "/images/eip/pr-review-1280.webp",
      avif: "/images/eip/pr-review-1280.avif",
      width: 1280,
      height: 981,
      // One alt covers the wide crop, the narrow crop and the home tile, so it names only what all three show.
      alt: "EIP's review of a pull request, in a dark theme: a risk tier of low, a risk score of 25 out of 100, and the dimensions table, each row with a score and a level.",
      caption: "EIP's advisory review on a real pull request in the public Icode Workshop repository: risk tier, 14 dimensions and findings.",
      narrow: { src: "/images/eip/pr-review-narrow.webp", width: 800, height: 400 },
      full: { src: "/images/eip/pr-review-full.webp", width: 1600, height: 2298 },
    },
    level: "assure",
    title: "Engineering intelligence",
    short: "Pull request review and a health check of the whole codebase, run by the iCode Engineering Intelligence Platform (EIP).",
    inShort:
      "EIP is our own review service. It checks each pull request before it merges and reports on the health of the whole repository. We set it up on your repositories, tune the rules with your team and hand it over.",
    whatItIs: [
      "EIP is a review service for pull requests, together with static analysis of a whole codebase. It gives reviewers a consistent first pass, so people spend their time on the questions that need judgement.",
      "Before a change merges, repeatable checks run first and give the same answer each time. An advisory AI review then adds comments on the diff. Each team's written policy decides what blocks a merge and what only warns, and the policy is a file in the repository, so changes to it are reviewed like any other change.",
      "Findings appear on the diff as SARIF annotations, the right reviewer is asked through CODEOWNERS, and every run leaves an audit record of what was checked, found and decided.",
      "Beyond single changes, EIP opens a weekly repo health report as an issue and posts a daily delivery digest to Microsoft Teams. It runs in GitHub Actions and uses the GitHub CLI (gh) and the Azure DevOps CLI (az boards) to raise issues and work items. n8n is optional.",
    ],
    pairs: [
      {
        task: "Checks before merging",
        system: "Runs repeatable checks first, then adds advisory AI comments on the diff.",
        people: "Reviewers read the findings and decide the change.",
      },
      {
        task: "Merge gates",
        system: "Applies the team's written policy: some findings block a merge, others only warn.",
        people: "The team writes the policy and changes it by pull request.",
      },
      {
        task: "Reviewer routing",
        system: "Asks the right reviewer through CODEOWNERS and records each run.",
        people: "Code owners review and approve.",
      },
      {
        task: "Reporting",
        system: "Opens a weekly repo health issue and posts a daily digest to Teams.",
        people: "Leads choose what to act on.",
      },
    ],
    deliverables: [
      "EIP set up on your repositories, in GitHub Actions",
      "A written merge policy, tuned with your team",
      "SARIF annotations on the diff and reviewer routing through CODEOWNERS",
      "The weekly repo health issue and the daily Teams digest",
      "Issue and work-item hooks through gh and az boards",
      "Handover and pairing, so your team runs it without us",
    ],
    stack: ["GitHub Actions", "SARIF", "CODEOWNERS", "GitHub CLI", "Azure DevOps CLI", "Microsoft Teams", "n8n (optional)"],
    related: ["engineering-intelligence-platform"],
  },
  {
    slug: "ai-software-factory",
    art: "agents",
    hero: {
      src: "/images/factory/monitor.webp",
      width: 1280,
      height: 900,
      alt: "The AI Software Factory run monitor in the dark theme: a finished run shown as five connected steps, triage, recall, implement, verify and dispatch, each marked finished, with a replay slider.",
      caption: "The run monitor in our AI Software Factory replays each step of a run. Stand-in data.",
    },
    level: "build",
    title: "AI Software Factory",
    short: "Routine tickets in, verified changes out. Our own AI Software Factory prepares a change, checks it against your tests and build, and a person always decides.",
    inShort:
      "The AI Software Factory is our own product, offered as a service. A ticket goes in, and a change that has passed your own tests and build comes out for a person to review. It never merges. We begin with a fit check on your real queue, and we say so plainly if the answer is not yet.",
    whatItIs: [
      "Many teams carry a backlog of small, well-specified tickets: a typo, a missing null check, a documentation fix, a setting that lives in a git repository. The factory takes such a ticket, works on it in a separate git worktree, runs your checks and prepares a change for review.",
      "Tickets arrive from GitHub Issues, Jira, Azure DevOps, an error tracker, an incident tool, a form or a file. Some of these adapters are checked against the vendor's published documentation only, so we validate the ones you need during the pilot.",
      "It runs on your terms. You choose the model host, including local models, and secrets are masked before anything is stored. Every run, gate decision and cost is recorded, and failed work is kept, not deleted.",
    ],
    pairs: [
      {
        task: "Intake",
        system: "Checks each webhook for a signature or token, and checks size, template, duplicate delivery and rate.",
        people: "Your team writes tickets with the required fields and acceptance criteria.",
      },
      {
        task: "Making the change",
        system: "Edits in a separate git worktree, fenced by a persona file that limits tools and paths, then runs your tests and build.",
        people: "You decide what counts as routine and which paths are out of bounds.",
      },
      {
        task: "Review gate",
        system: "Scores the diff against the acceptance criteria. The free default rules only block empty diffs and obvious secrets.",
        people: "A reviewer reads the pull request in full. The pull request says so.",
      },
      {
        task: "Decision",
        system: "Never merges. Defect fixes and risk drafts wait at a human gate, with an append-only log.",
        people: "A named person confirms, and a person merges.",
      },
      {
        task: "Failed work",
        system: "Keeps work that fails three attempts, or is blocked by a hook, on a quarantine branch with the reason.",
        people: "Reviewers read the reasons and choose what happens next.",
      },
    ],
    deliverables: [
      "A fit report from a look at one or two of your real queues, including \"not yet, fix the tests first\" where that is the truth",
      "The factory set up on one repository, with your verify commands and your protected paths",
      "Intake adapters for your tracker, validated against your own systems",
      "Runbooks, and training for your reviewers and ticket writers",
      "Support after handover",
    ],
    stack: ["Node.js", "Git worktrees", "SQLite", "GitHub Issues", "Jira", "Azure DevOps", "Local or hosted models"],
    related: ["ai-software-factory"],
    product: {
      safeguards: [
        { title: "Signed intake", text: "Each webhook is checked with a signature or token. Size, template, duplicate delivery and rate are checked too." },
        { title: "Baseline check", text: "If the repository is already failing, no agent starts." },
        { title: "Your own tests and build", text: "The verify commands are yours, and they run without the gateway's secrets." },
        { title: "Review gate", text: "The diff is scored against the acceptance criteria. With the free default rules it only blocks empty diffs and obvious secrets, and the pull request says a person must review it in full." },
        { title: "A person decides", text: "The factory never merges. Defect fixes and risk drafts also wait at a human gate that a named person confirms, with an append-only log." },
        { title: "Quarantine instead of delete", text: "Work that fails three attempts, or is blocked by a hook, is kept on a quarantine branch with the reason." },
      ],
      improvesSummary:
        "In plain terms: the factory remembers fixes that worked in this repository and shows them to later runs, and it can suggest work when it is idle. No model is trained or changed, and it does not learn from runs that passed first time.",
      improves: [
        {
          heading: "Lessons from approved fixes",
          points: [
            "A lesson is written only when a ticket failed its checks, an agent repaired it, and a review then approved the repaired change.",
            "It is two short sentences: the root cause, and one rule that prevents it. If the model is unavailable, a plain rule-based note is stored from the first error line and the changed files.",
            "Before a lesson is stored, secrets are masked and the text is scanned for hostile instructions. A lesson that trips the scan is kept for a person to read and is never shown to an agent.",
            "Near-duplicates are merged into the existing lesson.",
            "On a later ticket, the best matches are added to the agent's prompts. A lesson unused for 30 days ranks last, and a lesson that keeps missing is retired and no longer shown.",
            "Lessons live in a database file in your deployment. No screen lists them.",
          ],
        },
        {
          heading: "Idle scans, optional",
          points: [
            "Off unless configured. On a timer, when the queue is empty, a read-only persona can look at the code and suggest improvements.",
            "In draft mode, the default, suggestions become draft tickets for a person to send. In auto mode they enter the factory's own queue and pass the same checks as any ticket.",
            "Either way, the factory still never merges.",
          ],
        },
      ],
      shots: [
        { src: "/images/factory/ui-dashboard.webp", alt: "The AI Software Factory dashboard in the dark theme: the side menu of the local console, a form to send a ticket, counts of waiting, running, done, failed and needs-a-person tickets, a finished ticket, and a finished scan that drafted two tickets", width: 1280, height: 900, caption: "The dashboard takes a ticket and shows where every ticket and scan stands. Stand-in data." },
        { src: "/images/factory/pipeline.webp", alt: "The first steps of the pipeline: triage, recall and prepare, each with a short note on what it does and whether it is on", width: 795, height: 200, caption: "The pipeline lists the steps in order; the ones that keep work safe are locked on. Stand-in data." },
      ],
      suits: [
        "Software teams with a backlog of small tickets: typos, null checks, small fixes and documentation.",
        "Platform and operations teams whose configuration lives in git: infrastructure as code, pipeline definitions, feature-flag files, routing rules and runbooks.",
        "Defects reported by an error tracker. The defect responder writes a diagnosis with citations, and tries a fix only above a confidence threshold and after a person confirms.",
        "Alerts from an incident tool. They are logged by default, and routing rules can send them to a workflow.",
        "Risk capture from notes and signals, drafted as risk tickets through two human gates.",
      ],
      suitsNot: [
        "Work that does not end in a repository: changes made by clicking in an admin console, phone calls, approvals and purchasing.",
        "Repositories with no tests or build to run. The safeguards rest on your own checks, and without them the review falls entirely on a person.",
        "Repositories that are already failing. The baseline check stops every run until that is fixed.",
        "Large or novel design work. The factory is built for routine, well-specified tickets with acceptance criteria.",
        "Teams without a ticket habit. Tickets that miss required fields are refused.",
        "High volume today. The queue runs one job at a time in one process.",
        "Businesses that want no person in the loop. We do not offer that.",
      ],
      suitsNote:
        "For a council, a law firm or a hotel group, the honest fit is the IT or digital team, or their software supplier. It is not a tool for front-office staff.",
      engagement: [
        { name: "Discovery", text: "We look at one or two real queues and count the routine tickets by hand from your tracker. We check the repository: are the tests green, how long do they take, and who reviews. Together we agree what routine means and which paths are out of bounds. You receive a short fit report." },
        { name: "Pilot on one queue", text: "One repository, one ticket type and draft suggestions only, with your own reviewers. We start with the free local defaults or the model host you choose, and run for a fixed period. We measure from the factory's own records: tickets in, delivered, quarantined and why, review findings, and cost per run." },
        { name: "Review", text: "We read the quarantine reasons and the lessons with you, then decide together whether to widen, change or stop." },
        { name: "Widen", text: "More ticket types, the defect responder, more repositories, a reviewer panel, and deployment in your own cloud. One step at a time, each with its own check." },
        { name: "Hand over", text: "Runbooks, training for reviewers and ticket writers, and support." },
      ],
    },
  },
];

export const engagementSteps = [
  { name: "Discover", text: "A call about what you need, then a short look at your goals, data and constraints." },
  { name: "Propose", text: "A written proposal with scope, team, cost and how we will measure success." },
  { name: "Prove", text: "A small working slice on your systems within the first weeks." },
  { name: "Build", text: "Short iterations with demos, reviewed pull requests and green builds." },
  { name: "Hand over", text: "Documentation, pairing and training, so your team runs it without us." },
  { name: "Support", text: "Optional check-ins, reviews and help when the next question comes." },
];

export interface CaseStudy {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  challenge: string;
  approach: string[];
  runs: string[];
  outcomes?: string[];
  stack: string[];
  links: { label: string; href: string }[];
  featured?: boolean;
  /** The picture on the card and at the top of the page: a code-drawn illustration or an image. */
  /** `full` is an optional longer image the viewer opens instead of the cover, as on a service hero. */
  cover: { art: ArtKind } | { image: string; avif?: string; alt: string; width: number; height: number; caption?: string; full?: { src: string; width: number; height: number } };
  /** A figure beside the page heading. */
  figure?: "ai-head";
  video?: { name: string; caption: string; length: string };
  images?: { src: string; avif?: string; alt: string; width: number; height: number; caption?: string; wide?: boolean }[];
  /** A live demo shown on the case-study page. */
  demo?: "liquidity" | "interest";
  /** Where a product stands today (its data, how it runs for a client, its licence), shown under the summary. */
  maturity?: string;
  /** Replaces the generic closing call to action. `from` tags the contact link (/contact/?from=…) with where the visitor came from. */
  pilot?: { heading: string; text: string; cta: string; from: string };
}

export type ArtKind = "search" | "rag" | "agents" | "sdk" | "evals" | "training" | "strategy" | "civic" | "review" | "ingest";

export const work: CaseStudy[] = [
  {
    slug: "enterprise-knowledge",
    cover: { art: "rag" },
    title: "An AI knowledge layer for an engineering team",
    kind: "Client work, anonymised",
    featured: true,
    summary:
      "An AI knowledge layer over an engineering team's runbooks, tickets and documents. Engineers ask in plain words, and every answer cites its sources.",
    challenge:
      "Runbooks, tickets, architecture notes and incident history sit in different tools. Engineers spend time searching instead of fixing, and an AI answer without a source is hard to trust.",
    approach: [
      "Retrieval over the team's runbooks, tickets and documents, so onboarding, incident and architecture questions have one place to go.",
      "Pipelines that keep the index current as the sources change, and routing that sends each question to the source that owns the answer.",
      "Answers that cite the runbook, ticket or page they come from, and say so plainly when nothing fits.",
      "Engineers rate the answers as they work, and the ratings feed evals that show whether a change made the answers better or worse.",
    ],
    runs: [
      "Answers with their sources, from runbooks, tickets and documents",
      "Answers inside the tools the team already uses",
      "Ratings on answers, checked with evals",
    ],
    outcomes: [
      "Engineers find how-to and incident guidance where they already work, instead of searching across tools.",
      "Every answer shows where it comes from, so an engineer can check it in one click.",
    ],
    stack: ["ChromaDB", "Ollama", "n8n", "MCP", "TypeScript", ".NET"],
    links: [],
  },
  {
    slug: "eunomia",
    figure: "ai-head",
    cover: { image: "/media/eunomia-platforms-poster.webp", alt: "Eunomia: a customer conversation where the assistant asks for consent before sketching how savings could be spread", width: 1280, height: 720 },
    title: "Eunomia: a governed AI assistant for savings platforms",
    kind: "Our product",
    summary:
      "A savings assistant a platform can stand behind: exact figures from customers' own records, rates from the catalogue, a human reviewer, and every turn traced.",
    challenge:
      "Customers ask about their own money, so one invented figure becomes a complaint and a conduct risk. Firms that look after savings want an assistant that keeps to approved, checkable sources. Most assistants are built the other way round: a model first, guard rails later.",
    approach: [
      "A deterministic control loop runs a fixed series of checks on every answer. Rules decide what happens, and every figure a model writes must be found in the evidence, or the reply built from the evidence is served instead.",
      "Answers come from the customer's own records and the platform's product catalogue, each rate shown with its source and the time it was read.",
      "Anything outside its remit, or any attempt to bend its rules, gets a polite decline and a one-click route to a person.",
      "Going further needs consent: to sketch how savings could be spread, the customer agrees and picks a risk profile, and nothing is shown until the platform's reviewer approves it.",
      "Before any release, a panel of models is tested for grounded answers, and a quality gate blocks the release while a single wrong figure remains.",
      "When a quality alert fires, the assistant answers from its checked offline path and says why, so customers still get a checked answer.",
      "One framework, many domains: the core stays the same, a domain pack adds intents, rules and tools, and each platform brings its own branding, FAQ and tone.",
    ],
    runs: [
      "Every turn traced in Langfuse, with the policy decision, data version and prompt versions behind it",
      "Approval decisions shown on the customer's card within moments of the reviewer's choice",
      "Predictable costs: paid models run on revocable access codes, each with a daily turn allowance, under a monthly ceiling that falls back to the offline model when it is reached",
    ],
    outcomes: [
      "Customers get exact answers about their own savings, and a person whenever they want one.",
      "The platform can show an auditor why each answer was given and who approved it.",
    ],
    stack: ["TypeScript", "Next.js", "React", "Fastify", "PostgreSQL", "Langfuse", "Ollama", "zod", "Playwright"],
    links: [
      { label: "The book: Building Trustworthy AI Agents", href: "https://icodenet.github.io/enterprise-sovereign-hub/" },
      { label: "Watch: Eunomia for platforms (LinkedIn)", href: "https://lnkd.in/p/eNNUjwT9" },
      { label: "Watch: a second Eunomia film (LinkedIn)", href: "https://lnkd.in/p/eN3Arisg" },
    ],
    video: { name: "eunomia-platforms", caption: "Eunomia for savings platforms, filmed from the running product", length: "2:23" },
    maturity:
      "Where it stands: Eunomia runs on fictional data today, for sample savings platforms and councils. For a client it runs as a pilot in the client's own environment. Its licence is proprietary, so the code is not open source.",
    pilot: {
      heading: "Ask about a design-partner pilot",
      text: "A design partner is an early client who helps shape the product. Your pilot runs in your own environment, with the rules, tools and tests for your service.",
      cta: "Ask about a design-partner pilot",
      from: "eunomia-pilot",
    },
  },
  {
    slug: "homer-ai",
    cover: { image: "/media/homer-ai-overview-poster.webp", alt: "Homer AI: Claude calls the laptop-trained model, which writes Greek in the style of the Odyssey", width: 1280, height: 720 },
    title: "Homer AI: build your own LLM",
    kind: "Course, open source",
    summary:
      "A free course for developers new to machine learning: build a GPT-style model on Homer's Greek on a laptop with no GPU, then let Claude call it through MCP.",
    challenge:
      "Most engineers use large language models every day without seeing what is inside one. Courses on the subject tend to assume a GPU, a maths degree, or both.",
    approach: [
      "Eleven milestones, each one something you run on your own computer and see working: from a model made only of counting to a full GPT.",
      "Text to numbers, attention, a GPT built in the notebooks and shipped as code, and training on the Odyssey in a few minutes on a laptop CPU.",
      "Honest evaluation throughout: in-sample and held-out loss side by side, so a reader can tell learning from memorising.",
      "Your model as a tool: an MCP server lets Claude ask your model for text, and a search tool returns answers with a book and line you can open.",
      "Advanced chapters fine-tune GPT-2 and carry the grounded-answer pattern over to a company's own data.",
    ],
    runs: [
      "Jupyter notebooks in number order, with ready-made models so every notebook works before you train your own",
      "A GPT that trains in about three minutes on a laptop",
      "Claude calling the model you built, through MCP",
    ],
    stack: ["Python", "PyTorch", "Jupyter", "MCP", "uv"],
    links: [
      { label: "Homer AI on GitHub", href: "https://github.com/IcodeNet/homer-ai" },
      { label: "Watch the overview (LinkedIn)", href: "https://lnkd.in/p/eFcw2Stq" },
    ],
    video: { name: "homer-ai-overview", caption: "Homer AI: why build a tiny LLM, and the five steps", length: "1:42" },
    images: [
      { src: "/images/homer/word-journey.webp", alt: "One Greek word on its way through the model: its characters become numbers, the model scores the next letter, and the best guess is added", width: 1080, height: 900 },
      { src: "/images/homer/mcp-flow.webp", alt: "Claude Code asks the MCP server for its tools, calls the Homer model, and gets the text back with real lines", width: 1080, height: 780, caption: "Who says what, in order, when an agent calls a tool over MCP. A stand-in example from the Homer AI course." },
    ],
  },
  {
    slug: "ask-byron",
    cover: {
      image: "/images/ask-byron/evals-hero.webp",
      avif: "/images/ask-byron/evals-hero.avif",
      alt: "Ask Byron's quality page: golden-set evals run on every change, offline wiring on pull requests and live retrieval and groundedness checks on main, with a live eval dashboard",
      width: 770,
      height: 545,
      caption: "Ask Byron, running with test data.",
    },
    images: [
      { src: "/images/ask-byron/pipeline-rail.webp", avif: "/images/ask-byron/pipeline-rail.avif", alt: "The pipeline rail: guard, vector, search, rank, tools and model stages, each ticked as it completes", width: 805, height: 70, caption: "Ask Byron, running with test data.", wide: true },
      { src: "/images/ask-byron/mcp-flow.webp", avif: "/images/ask-byron/mcp-flow.avif", alt: "The flow: the visitor asks or picks a tool, and the assistant uses RAG or MCP tools on Azure AI Search and Azure OpenAI over the indexed CV corpus", width: 505, height: 93, caption: "Ask Byron, running with test data.", wide: true },
      { src: "/images/ask-byron/pipeline-trace.webp", avif: "/images/ask-byron/pipeline-trace.avif", alt: "The pipeline log: hybrid search returns three hits, ranking selects the top three chunks, and the grounded answer streams, each step with its latency", width: 395, height: 604, caption: "Ask Byron, running with test data." },
      { src: "/images/ask-byron/evals-how.webp", avif: "/images/ask-byron/evals-how.avif", alt: "How the quality platform works: fixed questions, numeric gates and a committed baseline catch retrieval regressions that manual spot checks miss", width: 770, height: 360, caption: "Ask Byron, running with test data." },
    ],
    title: "Ask Byron: a guarded RAG assistant on Azure",
    kind: "Live demo",
    summary:
      "A live assistant that answers questions about our principal engineer's work, with guards before and after the model and every stage shown as it runs.",
    challenge:
      "Most RAG demos send any question straight to a model. A public assistant needs to refuse off-topic and hostile questions cheaply, stay within a budget, and never leak personal data.",
    approach: [
      "A guard chain before the pipeline: topic checks, rate limits and a budget check, with optional Azure Content Safety.",
      "The question is embedded and searched with hybrid keyword and vector retrieval in Azure AI Search; below a score threshold, the assistant refuses rather than guesses.",
      "A grounded answer streams back, then passes an output check for personal data.",
      "Each stage (guard, vector, search, rank, model) is shown on screen as the answer is built.",
    ],
    runs: [
      "Azure Static Web Apps in front of a Flex Consumption Function App",
      "Evaluations of retrieval and answer quality on every change, with a dashboard",
    ],
    stack: ["Azure AI Search", "Azure OpenAI", "Azure Functions", "Static Web Apps", "TypeScript", "React", "Bicep"],
    links: [{ label: "Try Ask Byron", href: "https://thankful-bay-0edf68503.7.azurestaticapps.net/" }],
  },
  {
    slug: "icode-workshop",
    cover: { image: "/images/workshop-live-preview.webp", alt: "Icode Workshop: a lesson beside the code workbench", width: 1200, height: 750 },
    title: "Icode Workshop",
    kind: "Our product",
    summary: "A local-first learning workbench: each lesson sits beside a live workspace with real code, tests and previews.",
    challenge:
      "Engineers learn by doing, but most training puts the lesson in one window and the work in another, with no way to check progress or compare against a solution.",
    approach: [
      "Lessons, a file tree and an editor in one view, with real Node.js, Python, .NET, Rust, Jupyter and Docker runs.",
      "Previews of the learner's app on a separate sandbox origin, with locked-down headers.",
      "Diffs between any two versions of a step, saved playgrounds, check questions and progress saved on disk.",
      "Dark, light and high-contrast themes, keyboard shortcuts and automated accessibility checks.",
    ],
    runs: [
      "Automated learner journeys in Chromium, from failing starter to passing solution, on every change",
      "Courses authored as folders of Markdown, code and tests",
    ],
    stack: ["React", "Node.js", "Vite", "Playwright", "axe"],
    links: [{ label: "Icode Workshop on GitHub", href: "https://github.com/IcodeNet/Icode-workshop" }],
  },
  {
    slug: "azure-ai-search-course",
    cover: { image: "/images/training/workshop-rag-or-agent.webp", alt: "Icode Workshop in the dark theme, showing the RAG or agent step of the Azure AI Search course: the lesson on the left, a code workbench on the right and all ten tests passing", width: 1600, height: 1000, caption: "The course runs in Icode Workshop. A stand-in example." },
    title: "Azure AI Search for Apps and Agents",
    kind: "Course",
    summary: "A course for senior AI engineers: one governed FAQ knowledge base, built from index design to agents.",
    challenge:
      "Retrieval is where most RAG systems fail, yet most material skips index design, access control, evaluation and cost.",
    approach: [
      "One project throughout, Northbank Support, so each module builds on the last.",
      "Free local modules with deterministic fakes, and live Azure modules that create one tagged resource group and delete it at the end.",
      "Modules on index design, chunking and embeddings, hybrid and semantic retrieval, governance, evaluation, grounded answers, a React app and agents with MCP.",
    ],
    runs: [
      "Every hands-on step has a failing starter, tests and a reference solution in Icode Workshop",
      "A review factory checks the course structure on every change",
    ],
    stack: ["Azure AI Search", "Azure OpenAI", "TypeScript", "React", "MCP", "Bicep"],
    links: [{ label: "The course on GitHub", href: "https://github.com/IcodeNet/senior-ai-engineer-labs" }],
  },
  {
    slug: "jeves",
    cover: { image: "/images/jeves/terminal-doctor.webp", alt: "Jeves doctor: a checklist of config, profile, keys, project and ratings, each with its fix", width: 1000, height: 608 },
    title: "Jeves: feedback reports from Langfuse",
    kind: "Open source",
    summary: "A command-line reporter that turns the ratings users give an AI agent into reports a team can act on.",
    challenge:
      "Reading a month of thumbs-up and thumbs-down means opening conversations one by one, and ratings rarely reach the build pipeline.",
    approach: [
      "Joins every rating to the exact question and answer it rated, with the reasons the user ticked.",
      "Masks user ids, emails, phone and card numbers by default, and only ever reads from Langfuse.",
      "Writes Excel, CSV or JSON, and runs saved query rules that set an exit code a pipeline can act on.",
    ],
    runs: ["A demo mode on built-in sample data", "A doctor command that checks every link from config to ratings"],
    stack: ["TypeScript", "Node.js", "Langfuse", "Vitest"],
    links: [{ label: "Jeves on GitHub", href: "https://github.com/IcodeNet/langfuse-reporter" }],
  },
  {
    slug: "sovereign-hub",
    cover: { art: "agents" },
    title: "Enterprise Sovereign Intelligence Hub",
    kind: "Open source and book",
    summary: "A portfolio monorepo built one capability at a time, and the book Building Trustworthy AI Agents that explains it.",
    challenge:
      "Demo agents skip the parts production needs: input security, auditing of answers, resilience and tracing.",
    approach: [
      "A monorepo in Python and TypeScript: agent orchestration, resilience, retrieval and integration, each added as one real capability with evidence from an executed run.",
      "A security gate in front of the models, a reasoning agent with MCP tools and hybrid Graph-RAG, and a second agent that audits each draft.",
      "Circuit breakers, concurrency limits and deadlock detection, with each stage traced.",
      "The book gathers the work into a field guide. Its capstone chapter describes Eunomia, an architecture that assembles the pieces; Eunomia's implementation is not part of the repository.",
    ],
    runs: ["The book, published from the repository", "CI that type-checks, lints and builds, and runs live smoke tests when an API key is set"],
    stack: ["Python", "Pydantic AI", "FastMCP", "Qdrant", "Next.js", "Vercel AI SDK"],
    links: [
      { label: "The repository", href: "https://github.com/IcodeNet/enterprise-sovereign-hub" },
      { label: "The book", href: "https://icodenet.github.io/enterprise-sovereign-hub/" },
    ],
  },
  {
    slug: "citizen-el",
    cover: { art: "civic" },
    title: "Citizen EL: civic incident reporting with AI assistance",
    kind: "Our product",
    summary:
      "A bilingual platform where citizens report local problems from a phone, AI helps them write a clear report, and council staff triage it from one dashboard.",
    challenge:
      "Councils receive reports that are vague, misplaced or missing a photo, and staff spend time chasing details before any work can start.",
    approach: [
      "An Expo React Native app for citizens, in two languages, that takes photos and a location for each report.",
      "An AI step on the server that analyses the photo and suggests a title and a fuller description. The citizen keeps the final word before anything is sent.",
      "Content-safety checks on uploaded media and on display names.",
      "A React dashboard where council staff triage, assign and manage incidents.",
      "One Express and PostgreSQL API behind both apps, with a shared OpenAPI contract, generated clients and validators.",
      "Jurisdiction data, so every report reaches the right council area.",
    ],
    runs: [
      "The citizen app and the council dashboard on one API",
      "AI title and description suggestions from a photo",
      "Content-safety checks on media and names",
    ],
    outcomes: [
      "Designed so citizens can send a clear report quickly, in their own language.",
      "Designed so staff start from a complete report instead of chasing details.",
    ],
    stack: ["Expo", "React Native", "React", "Vite", "Express", "PostgreSQL", "Drizzle", "OpenAPI", "TypeScript"],
    links: [],
  },
  {
    slug: "engineering-intelligence-platform",
    cover: {
      image: "/images/eip/pr-review-1280.webp",
      avif: "/images/eip/pr-review-1280.avif",
      alt: "EIP's review of a pull request, in a dark theme: a risk tier of low, a risk score of 25 out of 100, and the dimensions table, each row with a score and a level.",
      width: 1280,
      height: 981,
      caption: "EIP's advisory review on a real pull request in the public Icode Workshop repository: risk tier, 14 dimensions and findings.",
      full: { src: "/images/eip/pr-review-full.webp", width: 1600, height: 2298 },
    },
    title: "Engineering Intelligence Platform (EIP): review every change",
    kind: "Our product",
    summary:
      "EIP is our own review service for pull requests: fixed checks run first, an AI reviewer adds advice, and each team's written rules decide what can merge.",
    challenge:
      "Busy reviewers miss things, and the same mistakes come back. A team wants every change looked at the same way, with an AI that helps reviewers think, while people and rules stay in charge of what ships.",
    approach: [
      "Repeatable checks come first: code that crosses a layer it should not, credentials committed by mistake, changes that arrive without the tests a team expects, and edits that would break an agreed API.",
      "An AI reviewer reads the change and leaves suggestions. Its comments inform the reviewer and never stop a merge by themselves.",
      "Each team writes down its own rules: which severity levels matter, what holds a merge and what only warns. The service reads that file, so a change to the rules is reviewed like any other code.",
      "Findings appear on the diff itself as SARIF annotations, and the right reviewer is asked through CODEOWNERS, alongside the branch protection the team already uses.",
      "Every run leaves an audit record of what was checked, what was found and what was decided.",
      "A reporting module looks across the whole repository as well as single changes: it opens a repo health issue each week and posts a short delivery digest to Microsoft Teams each day.",
      "GitHub Actions workflows call the service on each run. Findings worth tracking become issues or work items through the GitHub CLI (gh) or the Azure DevOps CLI (az boards), and a short summary of each run feeds the team's dashboards. Teams that already use n8n can pick the summary up there too.",
    ],
    runs: [
      "Repeatable checks on every pull request",
      "Advisory AI comments on the diff",
      "Merge decisions from each team's written rules",
      "A weekly repo health issue and a daily delivery digest in Teams",
    ],
    stack: [".NET", "GitHub Actions", "SARIF", "GitHub CLI", "Azure DevOps CLI"],
    links: [{ label: "EIP on GitHub", href: "https://github.com/IcodeNet/icode-engineering-intelligence-platform" }],
  },
  {
    slug: "ai-software-factory",
    cover: { image: "/images/factory/monitor.webp", alt: "The run monitor in the AI Software Factory console, in the dark theme: a ticket-to-pull-request run replayed as five finished steps, triage, recall, implement, verify and dispatch", width: 1280, height: 900, caption: "The factory console, running with stand-in data." },
    title: "AI Software Factory: routine tickets in, verified changes out",
    kind: "Our product",
    summary:
      "Our own AI Software Factory, offered as a service: well-specified tickets become changes that pass your own tests and build, and a person decides what merges.",
    challenge:
      "Every team has small, routine tickets that wait behind bigger work. The team wants those tickets handled without handing control of the repository to an AI, and without a change that nobody has checked.",
    approach: [
      "Each ticket arrives through a signed webhook or a source adapter, and is checked for size, template, duplicate delivery and rate.",
      "If the repository is already failing, no agent starts. Otherwise an agent works in a separate git worktree, fenced by a persona file that limits its tools and paths.",
      "The customer's own tests and build decide whether the change passes, and a review gate scores the diff against the acceptance criteria.",
      "The factory never merges. A person reviews each change, and defect fixes and risk drafts wait at a human gate that a named person confirms.",
      "Work that fails three attempts is kept on a quarantine branch with the reason, not deleted.",
      "Fixes that failed, were repaired and then approved are remembered as short lessons and shown to later runs on the same repository. Optional idle scans can draft tickets for a person to send.",
    ],
    runs: [
      "Intake from GitHub Issues, Jira, Azure DevOps, an error tracker, an incident tool, a form or a file",
      "The customer's own tests and build as the gate",
      "A model host the customer chooses, including local models",
      "A record of every run, gate decision and cost",
    ],
    stack: ["Node.js", "Git worktrees", "SQLite", "GitHub Issues", "Jira", "Azure DevOps"],
    links: [],
  },
  {
    slug: "icode-hq",
    cover: { image: "/images/hq/hero.webp", alt: "HQ drawn as two connected brains above an office building, with lines running down to floors labelled sales and marketing, software delivery, operations, finance, people and customer support", width: 1200, height: 800, caption: "The picture at the top of the template." },
    title: "iCode HQ: the public template for an AI head office",
    kind: "Our product",
    summary:
      "A public GitHub template for running a company with AI agents: one private repository for plans, decisions and handoffs, and one set of rules for every agent.",
    challenge:
      "Agents do useful work, and then the thread is lost: what was decided, what is finished and what waits for a person. A company wants its agents to keep going without handing them the final say.",
    approach: [
      "One private repository holds plans, decisions, progress entries, reviews and handoff notes as plain files, so a new session picks up where the last one stopped.",
      "One set of rules applies to every agent: evidence before \"done\", an independent review, owner gates for anything risky and a stop switch.",
      "A decision queue gives every question for the owner a recommended default, so work carries on while the owner decides.",
      "The defaults are safe. Agents never merge at the default autonomy level, nothing runs on a schedule until the owner says so, and CI scans for secrets.",
      "A starter prompt interviews the owner and proposes a first plan as a pull request, which the owner reads and merges.",
      "Four optional modules cover software delivery, funding watch, sales and marketing, and compliance. Each is off until the owner turns it on.",
      "Small tools in plain Node check the repository, validate the files and build a status view, and an optional status page stays on the owner's machine. A filled-in example company shows the end state.",
    ],
    runs: [
      "The same rules for every agent, in every session",
      "A decision queue with a recommended default for each question",
      "Plans, progress and handoff notes kept as files in your own repository",
      "Checks and a secret scan in CI",
    ],
    stack: ["GitHub", "Git", "Markdown", "Node.js", "GitHub Actions", "Claude Code"],
    links: [{ label: "iCode HQ on GitHub", href: "https://github.com/IcodeNet/icode-hq-template" }],
    images: [
      { src: "/images/hq/readme.webp", alt: "The template's README: the heading HQ, your company's AI head office, then lists headed Who it is for, What you get and What it does not do", width: 1320, height: 1617, caption: "The template's README, rendered locally in a dark theme." },
      { src: "/images/hq/status-page.webp", alt: "The HQ status page for an example company: counts of projects, decisions waiting for the owner, work in flight and recent progress, then a table for each, with a recommended default beside every decision", width: 1200, height: 1061, caption: "The optional status page, built from the invented company Acme Widgets." },
    ],
  },
  {
    slug: "kyvernetes",
    cover: { art: "agents" },
    title: "kyvernetes: a team of AI agents for .NET delivery",
    kind: "Our product",
    summary:
      "An 18-agent pipeline that plans, builds, reviews and documents .NET 10 changes, and opens a pull request with full review coverage.",
    challenge:
      "A single coding agent writes code quickly but skips the planning, criticism, documentation and record-keeping a senior team relies on.",
    approach: [
      "Specialised agents with one job each: planner, researcher, worker, critics, a debate panel, doc-writer, publisher, scribe and a retrospective.",
      "An implement mode that turns a goal into a reviewed pull request, with analyser, preflight and static-critic gates and a full build and test run before review.",
      "A review mode that runs the critic panel against an existing pull request and posts its comments.",
      "A planning mode that breaks an epic into right-sized GitHub issues, refined interactively.",
      "A scribe that writes run artefacts and keeps team memory, and a retrospective after every run.",
    ],
    runs: ["Implement, review and plan modes", "Pull requests with risk-rated changed files", "Run records and team memory"],
    stack: [".NET 10", "GitHub", "Claude Code"],
    links: [],
  },
  {
    slug: "eval-dashboards",
    cover: {
      image: "/media/open-source/report-dark-1280.webp",
      avif: "/media/open-source/report-dark-1280.avif",
      alt: "An eval-dashboards report in the dark theme, with the quality gate marked as passed and summary tiles beneath it.",
      width: 1280,
      height: 632,
      caption: "A sample eval report with stand-in data.",
    },
    title: "eval-dashboards: a standard for AI evaluation results",
    kind: "Our product",
    summary:
      "A schema-first, offline-first toolkit that turns any eval runner's results into one standard file, then dashboards, CI quality gates and a run history.",
    challenge:
      "Eval results end up in each runner's own format or a vendor's system, which makes them hard to compare, gate on in CI or keep.",
    approach: [
      "A JSON Schema for eval results, with teaching docs, that any runner can emit: Vitest, Jest, custom Node.js or Python.",
      "Static HTML dashboards that work offline, with no server.",
      "Quality gates that fail a build on regressions, with preflight suites, warning budgets, rolling and champion baselines, and an optional statistical check.",
      "Run history, and publishing to GitHub Pages; examples for GitHub Actions and Azure Pipelines.",
    ],
    runs: ["A command-line tool that scaffolds, reports, gates and publishes", "A documentation site", "A demo that runs with no runner, key or network"],
    stack: ["TypeScript", "Node.js", "JSON Schema", "GitHub Actions", "Azure Pipelines"],
    links: [],
  },
  {
    slug: "foundry-faq-agent",
    cover: { art: "search" },
    title: "Safe FAQ answers for a Microsoft Foundry agent",
    kind: "Reference build",
    summary:
      "A working Azure build that adds approved FAQ answers to an existing Foundry agent, and refuses to guess when no approved answer fits.",
    challenge:
      "A support agent that improvises answers about money or policy creates risk. It should answer only from approved wording, and say so when it cannot.",
    approach: [
      "A hosted agent in Microsoft Foundry that decides what kind of help each question needs.",
      "Exact-wording checks in code first, then Azure AI Search over the approved FAQs, then a rule that accepts one clear result or refuses.",
      "A Fastify API and a React page in front, with Bicep for every Azure resource.",
      "Local safety tests, live search and final-answer tests, and an evaluation set that counts both right answers and correct refusals.",
      "Plain-English decision notes and diagrams for developers and leaders.",
    ],
    runs: ["The agent, API and web page on Azure", "Evaluation runs that check answers and refusals"],
    stack: ["Microsoft Foundry", "Azure AI Search", "Python", "Fastify", "React", "Bicep"],
    links: [],
  },
  {
    slug: "checked-data-imports",
    cover: { art: "ingest" },
    title: "Checked, versioned data imports from spreadsheets",
    kind: "Reference build",
    summary:
      "A pipeline that reads partners' spreadsheets with fixed rules first, uses AI only where the answer traces to the file, and has a person approve each import.",
    challenge:
      "The same figures arrive in many different layouts. If a model reads them freely, nobody can say where a number came from, so nobody can trust it.",
    approach: [
      "A series of fixed parsers that recognise known layouts and units, with model output accepted only when it points back to a cell in the file.",
      "A canonical data model in TypeScript and zod, and Postgres persistence with migrations.",
      "A Fastify submission API, a submitter portal and a reviewer console.",
      "Realistic test documents for the happy path, the unhappy path and the wrong format, and Playwright tests in a real browser.",
    ],
    runs: ["Upload, parse and store, end to end", "Records and validation results through the API"],
    stack: ["TypeScript", "zod", "Fastify", "React", "Vite", "PostgreSQL", "Playwright", "Turborepo"],
    links: [],
  },
  {
    slug: "money-over-time",
    cover: { art: "sdk" },
    demo: "liquidity",
    title: "Money over time, made clear",
    kind: "Live demo",
    summary:
      "Interactive views that show when savings become available and how a portfolio grows, built to stay clear on a phone and readable without the chart.",
    challenge:
      "People need to see when savings mature, how long notice takes and what interest has added, at a glance, but most charts hide the detail or fall apart on a small screen.",
    approach: [
      "A timeline of when money becomes available, across a cash account and easy-access, notice and fixed-term savings, horizontal on wide screens and vertical on phones.",
      "A cumulative view of how much is available by each date.",
      "A portfolio growth chart: contributions and interest over time, with deposits, withdrawals and rate changes marked.",
      "Every view has a plain data table, works with a keyboard and a screen reader, and follows the site's themes.",
    ],
    runs: ["Two live demos on this page, with sample accounts and figures"],
    stack: ["TypeScript", "SVG", "Design tokens"],
    links: [],
  },

];

/**
 * Organisations iCode.net Limited has delivered contracts for (owner decision
 * D1, 22 Dec 2026; Isotrack added 23 Dec 2026). Each is named with the kind of work only: no years,
 * project details, figures or internal names. Shown on /about/#clients and,
 * names only, in the home page band.
 */
export const clients = [
  { name: "Barclays", work: "Front-end and .NET engineering for regulatory platforms" },
  { name: "Bank of America", work: "Angular and .NET application engineering" },
  { name: "McLaren Electronic Systems", work: "Desktop .NET tooling for telemetry" },
  { name: "Betfred", work: "React front ends on AWS serverless" },
  { name: "Bet365", work: "Web application engineering" },
  { name: "BBC Worldwide", work: "Web application engineering" },
  { name: "Dunnhumby / KSS", work: "React and .NET analytics applications" },
  { name: "Centrica / British Gas", work: "Web application engineering" },
  { name: "Human Recognition Systems", work: ".NET service APIs for identity systems" },
  { name: "Late Rooms", work: "Web application engineering for an online hotel booking site" },
  { name: "Payvyne", work: "React and Angular front ends backed by .NET Core APIs for payment products" },
  { name: "Isotrack", work: "Reports from vehicle telemetry data, built with Microsoft SQL Server Reporting Services" },
];

/**
 * The three groups on /work/, in page order, by each case study's `kind`:
 * client work first, then our products, then everything else (live demos,
 * courses, reference builds and open-source tools).
 */
export const workGroups = (items: CaseStudy[] = work) => ({
  client: items.filter((w) => w.kind.startsWith("Client work")),
  products: items.filter((w) => w.kind === "Our product"),
  demos: items.filter((w) => !w.kind.startsWith("Client work") && w.kind !== "Our product"),
});

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
export const workBySlug = (slug: string) => work.find((w) => w.slug === slug);
export const levelById = (id: LevelId) => levels.find((l) => l.id === id)!;

/** The coding agents and agent tooling the team uses and trains teams on. Tools, not partnerships. */
export const tools: { group: string; items: string[] }[] = [
  {
    group: "Coding agents",
    items: [
      "Claude Code",
      "OpenAI Codex",
      "Google Antigravity",
      "Gemini Code Assist",
      "GitHub Copilot, its CLI and coding agent",
      "Cursor",
      "xAI Grok Build",
      "Amazon Kiro",
      "Windsurf",
      "Devin",
      "Jules",
      "OpenCode",
    ],
  },
  { group: "Our own agent stack", items: ["Hermes Agent", "Herdr, the terminal multiplexer that watches Hermes", "Ollama for local models"] },
];
