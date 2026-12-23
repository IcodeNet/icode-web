/**
 * The sector pages: /sectors/ and one page for each kind of buyer we serve.
 * All their text lives here, so it can be reviewed in one place. The audit's
 * price is never typed here: the pages read it from src/lib/offer.ts.
 *
 * Rules for this text (see AGENTS.md): we are a team, never one person; no
 * client is named and no case study, figure or outcome is invented; laws and
 * regulators are named only in general terms, and nothing promises compliance.
 */

export interface SectorLink {
  href: string;
  label: string;
}

export interface SectorPoint {
  title: string;
  text: string;
  link?: SectorLink;
}

export interface Sector {
  slug: string;
  /** Short name, used in the index and the breadcrumb. */
  name: string;
  /** The page's h1. */
  headline: string;
  /** Meta description: 160 characters or fewer. */
  description: string;
  /** One line for the index page. */
  short: string;
  intro: string;
  problems: SectorPoint[];
  help: SectorPoint[];
  /** Why the audit is a sensible first step for this sector. */
  audit: string;
  /** Why the AI readiness review is a sensible first step for a team with no code to check. */
  readiness: string;
  closing: { heading: string; text: string; subject: string };
}

/** Said on every sector page, under the problems. */
export const CARE_NOTE =
  "We do not promise that any system makes you compliant with a law or a regulator's rules. We show plainly what a system does, what data it uses and who approved it, so your own data protection and legal advisers can judge it.";

const strategy: SectorLink = { href: "/services/ai-strategy-and-enablement/", label: "AI strategy and enablement" };
const rag: SectorLink = { href: "/services/rag-and-knowledge-systems/", label: "RAG and knowledge systems" };
const agents: SectorLink = { href: "/services/agents-and-mcp/", label: "Agents and MCP" };
const evals: SectorLink = { href: "/services/evaluation-and-observability/", label: "Evaluation and observability" };
const training: SectorLink = { href: "/services/training-and-workshops/", label: "Training and workshops" };

export const sectors: Sector[] = [
  {
    slug: "councils",
    name: "Councils and public bodies",
    headline: "AI for councils and public bodies",
    description: "AI for councils and public bodies: clearer resident reports, search that shows its sources, and tests and records you can show in public.",
    short: "More requests than staff, answers buried in documents, and every decision open to public scrutiny.",
    intro:
      "Councils and other public bodies are asked to do more with less, and to do it in the open. We help you use AI where it saves staff time, with the checks that let you show residents and members what it does.",
    problems: [
      {
        title: "More requests than staff",
        text: "Residents get in touch by phone, email, web forms and social media. Many reports arrive vague, in the wrong place or missing a detail, and staff spend time chasing them before any work can start.",
      },
      {
        title: "Answers buried in documents",
        text: "Policies, committee papers and guidance run to thousands of pages. Staff and residents struggle to find the one paragraph that answers their question.",
      },
      {
        title: "Every decision is public",
        text: "Spending and decisions must stand up to questions from residents, members and auditors. An AI tool that nobody can explain is a risk, however useful it looks.",
      },
      {
        title: "Buying must be done properly",
        text: "Public procurement, the rules for how public bodies buy, asks for a clear scope, a known cost and a supplier who can explain what they deliver. An open-ended AI pilot is hard to buy and harder to defend.",
      },
      {
        title: "Residents' personal data",
        text: "Much of what a council holds is personal, and some of it is sensitive. Any AI system has to handle it in line with UK GDPR and the Data Protection Act 2018.",
      },
    ],
    help: [
      {
        title: "Find where AI helps, and where it does not",
        text: "We look at your services with you, rank the uses worth trying by value and risk, and say plainly where AI is the wrong tool.",
        link: strategy,
      },
      {
        title: "Clearer reports from residents",
        text: "Citizen EL, our own civic reporting product, shows the approach. A resident takes a photo, AI suggests a clear title and description, the resident keeps the final word, and staff sort and assign reports from one dashboard.",
        link: { href: "/work/citizen-el/", label: "About Citizen EL" },
      },
      {
        title: "Search that shows its sources",
        text: "An assistant that answers only from documents you choose and links each answer to the passage it came from. This is often called RAG (retrieval-augmented generation): the system finds the passages first, then answers from them, or says it does not know.",
        link: rag,
      },
      {
        title: "Tests and records you can show",
        text: "Evals (repeatable tests of what an AI system does) run on every change, and an audit trail, a record of who did what and when, shows what the system did and who approved it.",
        link: evals,
      },
      {
        title: "Training for your digital team",
        text: "Hands-on sessions for your IT and digital staff, or for your software supplier, so the knowledge stays with you after we leave.",
        link: training,
      },
    ],
    audit:
      "If you already run AI tools, or a supplier is building one for you, the audit is a fixed-price check of the code behind it. A fixed scope, and a price agreed before any work starts, make it easier to explain what you are buying and why.",
    readiness:
      "If you have no software of your own to check, start with one process, such as answering residents' routine requests, or with one AI tool a supplier is offering you. We set out its risks, what is safe to automate and what to measure.",
    closing: {
      heading: "Tell us what your council wants AI to do",
      text: "Describe the service, the problem or the tool you already have. We reply with a short written view of what we would do and what it would take.",
      subject: "AI for a council or public body",
    },
  },
  {
    slug: "law-firms",
    name: "Solicitors and law firms",
    headline: "AI for solicitors and law firms",
    description: "AI for solicitors and law firms: search across your own documents with sources, drafting with a lawyer in charge, and client confidentiality protected.",
    short: "Hours lost searching, AI tools that make things up, and client confidentiality that must never slip.",
    intro:
      "Law firms run on documents and on trust. We help you use AI to find and draft faster, without putting client confidentiality at risk.",
    problems: [
      {
        title: "Time lost searching",
        text: "Precedents, past advice and know-how sit across document systems, shared drives and inboxes. Fee earners, the lawyers and staff whose time is billed, spend hours finding what the firm already knows.",
      },
      {
        title: "AI that makes things up",
        text: "General AI tools can write confident text that is wrong, including references to sources that do not exist. In legal work, one invented reference is one too many.",
      },
      {
        title: "Client confidentiality",
        text: "Firms must protect client confidentiality and meet their regulator's standards. Pasting client material into a public AI tool can put both at risk.",
      },
      {
        title: "Staff using AI anyway",
        text: "People already try public AI tools to save time, often before the firm has a policy. A ban alone leaves the need unmet.",
      },
      {
        title: "Personal data in every file",
        text: "Client files hold personal data, often sensitive. Any AI system has to handle it in line with UK GDPR and the Data Protection Act 2018.",
      },
    ],
    help: [
      {
        title: "A policy and a plan",
        text: "We help you decide which AI tools staff may use, for what, and with which data, then rank the uses worth building by value and risk.",
        link: strategy,
      },
      {
        title: "Search across your own documents, with sources",
        text: "An assistant that answers only from documents you choose, links each answer to the passage it came from, and can be set up so that people see only the documents they are allowed to see. This is often called RAG (retrieval-augmented generation). When the evidence is thin, it says it does not know.",
        link: rag,
      },
      {
        title: "Drafting with a lawyer in charge",
        text: "AI agents, systems that take steps and use tools on their own, can prepare first drafts and checklists. Each one waits for a person to approve it, and nothing reaches a client without a lawyer's review.",
        link: agents,
      },
      {
        title: "Tests that measure accuracy",
        text: "Evals (repeatable tests of what an AI system does) check answers against questions your own lawyers have answered, on every change, so you know when quality slips.",
        link: evals,
      },
      {
        title: "A worked example you can inspect",
        text: "Eunomia, our governed AI assistant for savings platforms, shows the approach. Every answer passes a fixed series of checks, risky steps wait for a person, and every turn is recorded for audit.",
        link: { href: "/work/eunomia/", label: "About Eunomia" },
      },
    ],
    audit:
      "If your firm already uses AI-assisted software, or a supplier is building some for you, the audit checks the code behind it: who reviews changes, whether risky features are switched off by default, and whether passwords or keys are left in the code.",
    readiness:
      "If your firm has no software of its own to check, start with one process, such as the first sort of incoming documents, or with one AI tool a supplier is offering you. We set out its risks, what is safe to automate and what to measure.",
    closing: {
      heading: "Tell us what your firm wants AI to do",
      text: "Describe the work, the worry or the tool you already use. We reply with a short written view of what we would do and what it would take.",
      subject: "AI for a law firm",
    },
  },
  {
    slug: "hotels",
    name: "Hotels and hospitality",
    headline: "AI for hotels and hospitality",
    description: "AI for hotels and hospitality: a guest assistant that answers from your own information, replies drafted for staff, and less back-office busywork.",
    short: "The same guest questions at all hours, small teams in busy seasons, and information spread across many systems.",
    intro:
      "Hotels answer the same questions day and night, with small teams and busy seasons. We help you use AI for the routine work, so your staff have more time for the welcome.",
    problems: [
      {
        title: "The same questions, at all hours",
        text: "Guests ask about check-in times, parking, breakfast and rooms by email, web chat and messaging apps, often outside office hours.",
      },
      {
        title: "Small teams, busy seasons",
        text: "Seasonal peaks and staff turnover mean new people must learn fast, while the know-how lives in a few people's heads.",
      },
      {
        title: "Information in many places",
        text: "Room details, policies and local tips sit in booking systems, spreadsheets and documents that do not talk to each other.",
      },
      {
        title: "A wrong answer costs trust",
        text: "An AI assistant that promises a room, a price or a service you do not offer creates a complaint, and sometimes a bad review.",
      },
      {
        title: "Guests' personal data",
        text: "Bookings hold names, contact details and preferences. Any AI system has to handle them in line with UK GDPR and the Data Protection Act 2018.",
      },
    ],
    help: [
      {
        title: "A guest assistant that answers from your information",
        text: "It answers only from information you approve and says when it does not know. It hands the conversation to a member of staff when it is unsure, or when a guest asks for a person. This approach is often called RAG (retrieval-augmented generation): the system finds the right passage first, then answers from it.",
        link: rag,
      },
      {
        title: "Replies drafted for staff to approve",
        text: "AI agents, systems that take steps and use tools on their own, can draft replies to guest emails and messages. Your staff check and send them, so the tone stays yours.",
        link: agents,
      },
      {
        title: "Less back-office busywork",
        text: "Workflow automations join forms, email, calendars and spreadsheets so routine steps run on their own, with AI only where judgement helps.",
        link: { href: "/work/automations/", label: "See the automations we build" },
      },
      {
        title: "Tests before guests see it",
        text: "Evals (repeatable tests of what an AI system does) check the assistant against real guest questions before it goes live, and again after every change.",
        link: evals,
      },
      {
        title: "Training for your team",
        text: "Hands-on sessions for whoever looks after your systems, in house or at your software supplier, so the knowledge stays with you.",
        link: training,
      },
    ],
    audit:
      "If you already have an AI chat tool, or a supplier is building AI features for you, the audit checks the code behind them, so problems are found before a guest finds them.",
    readiness:
      "If your hotel has no software of its own to check, start with one process, such as answering guests' questions before they arrive, or with one AI tool a supplier is offering you. We set out its risks, what is safe to automate and what to measure.",
    closing: {
      heading: "Tell us what your hotel wants AI to do",
      text: "Describe the questions, the busywork or the tool you already have. We reply with a short written view of what we would do and what it would take.",
      subject: "AI for a hotel or hospitality business",
    },
  },
];

export const sectorBySlug = (slug: string) => sectors.find((s) => s.slug === slug);

/** The /sectors/ index page. */
export const SECTORS_INDEX = {
  title: "Sectors",
  headline: "Sectors we serve",
  description: "How iCode.net helps councils and public bodies, solicitors and law firms, and hotels use AI safely, with a fixed-price audit to start.",
  intro:
    "We assemble a team for each project. These pages set out the problems three kinds of organisation commonly face, and what we do about them.",
  audit:
    "Whatever your sector, the AI Engineering Assurance Audit is a fixed-price place to start: a check of the code behind your AI, with a plain-English report, a findings call and a prioritised fix list.",
};
