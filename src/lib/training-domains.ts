/**
 * The 12 AI domains shown on /training/ under "Training by AI domain"
 * (owner request, 25 Dec 2026), in the owner's order and wording, and the
 * published lessons that teach each one.
 *
 * Every link points to a lesson or course that is public on GitHub today,
 * checked on 25 Dec 2026 against the course repositories themselves. A domain
 * with no published lessons has an empty `lessons` list and shows
 * "In preparation" with no link. When the first lessons of a new course are
 * merged and public, add them to that domain's `lessons` and change `status`.
 * Never link a repository that does not exist or is not public.
 *
 * `status`:
 * - "taught": published lessons teach the domain end to end.
 * - "partly": published lessons teach part of it; more are in preparation.
 * - "preparation": nothing is published yet.
 */
export type DomainStatus = "taught" | "partly" | "preparation";

export interface DomainLesson {
  /** The course's public name, as its README gives it. */
  course: string;
  /** The lesson, module or chapter title; together with `course` this is the link text. */
  lesson: string;
  /** An https://github.com/IcodeNet/... (or icodenet.github.io) address. */
  href: string;
}

export interface TrainingDomain {
  /** Short stable id, used for the heading id on the page. */
  id: string;
  /** The domain, worded as in the owner's list. */
  title: string;
  /** One plain-English line on what the domain is. */
  explain: string;
  status: DomainStatus;
  lessons: DomainLesson[];
}

const GH = "https://github.com/IcodeNet";
const AZURE = "Azure AI Search for Apps and Agents";
const LANGCHAIN = "LangChain and LangGraph";
const HOMER = "Homer AI";
const AGENTS = "AI Agents and Evals";
const BITESIZE = "iCode Bitesize";
const LANGFUSE = "Langfuse 101";
const PROMPTS = "Prompt engineering with local models";

export const STATUS_TEXT: Record<DomainStatus, string> = {
  taught: "Taught in our courses",
  partly: "Partly taught; more lessons in preparation",
  preparation: "In preparation",
};

export const TRAINING_DOMAINS: TrainingDomain[] = [
  {
    id: "rag",
    title: "Retrieval augmented generation (RAG): knowledge management with grounded answers",
    explain: "Answering questions from your own documents, with the sources shown, and saying so when the documents do not hold the answer.",
    status: "taught",
    lessons: [
      { course: AZURE, lesson: "An evidence prompt with citations", href: `${GH}/senior-ai-engineer-labs/tree/main/course/exercises/47` },
      { course: AZURE, lesson: "The grounded answer API", href: `${GH}/senior-ai-engineer-labs/tree/main/course/exercises/50` },
      { course: LANGCHAIN, lesson: "Lesson 7, retrieval and RAG", href: `${GH}/langchain-langgraph-course/tree/main/course/exercises/07` },
      { course: HOMER, lesson: "Chapter 9, grounded answers", href: `${GH}/homer-ai/tree/main/notebooks/09_advanced_grounded_answers` },
    ],
  },
  {
    id: "governance",
    title: "Model governance: bias mitigation, explainability, compliance, regulations",
    explain: "Keeping AI fair, explainable and within the law, and protecting personal data along the way.",
    status: "partly",
    lessons: [
      { course: AZURE, lesson: "Finding and removing personal data", href: `${GH}/senior-ai-engineer-labs/tree/main/course/exercises/80` },
      { course: BITESIZE, lesson: "Redact before you prompt", href: `${GH}/icode-bitesize/tree/main/course/exercises/05` },
      { course: LANGFUSE, lesson: "Layered guardrails", href: `${GH}/langfuse-101/tree/main/11-hierarchical-guardrails` },
    ],
  },
  {
    id: "prompting-fine-tuning",
    title: "Prompt engineering or fine-tuning foundation models",
    explain: "Getting reliable results from a large model, either by how you ask or by training it further on your own examples.",
    status: "partly",
    lessons: [
      { course: PROMPTS, lesson: "The whole course, nine lessons", href: `${GH}/icode-course-prompt-engineering` },
      { course: HOMER, lesson: "Chapter 8, fine-tuning", href: `${GH}/homer-ai/tree/main/notebooks/08_advanced_fine_tuning` },
      { course: LANGFUSE, lesson: "Prompt management", href: `${GH}/langfuse-101/tree/main/06-prompt-management` },
    ],
  },
  {
    id: "classic-ml",
    title: "Training and deploying traditional ML models: regression, clustering for predictive tasks",
    explain: "Classic machine learning that predicts a number, sorts items into classes or finds groups in your data.",
    status: "preparation",
    lessons: [],
  },
  {
    id: "evaluation",
    title: "Model evaluation: benchmarking AI performance",
    explain: "Measuring how good an AI system is, the same way every time, so a change can be shown to help or harm.",
    status: "taught",
    lessons: [
      { course: AGENTS, lesson: "Golden sets and checks", href: `${GH}/icode-course-agents-evals/tree/main/course/exercises/30` },
      { course: AGENTS, lesson: "Rubrics and judge prompts", href: `${GH}/icode-course-agents-evals/tree/main/course/exercises/40` },
      { course: LANGFUSE, lesson: "Evaluations and scores", href: `${GH}/langfuse-101/tree/main/12-evaluations-scores` },
      { course: BITESIZE, lesson: "Your first eval", href: `${GH}/icode-bitesize/tree/main/course/exercises/02` },
    ],
  },
  {
    id: "agents",
    title: "Building autonomous agents: multi-agent simulations, decision-making AI",
    explain: "AI that plans and acts in steps, using tools, alone or as a team of agents.",
    status: "taught",
    lessons: [
      { course: LANGCHAIN, lesson: "Lesson 5, the first agent", href: `${GH}/langchain-langgraph-course/tree/main/course/exercises/05` },
      { course: LANGCHAIN, lesson: "Lesson 11, multi-agent graphs", href: `${GH}/langchain-langgraph-course/tree/main/course/exercises/11` },
      { course: AGENTS, lesson: "The agent loop", href: `${GH}/icode-course-agents-evals/tree/main/course/exercises/10` },
      { course: LANGFUSE, lesson: "Multi-agent systems", href: `${GH}/langfuse-101/tree/main/10-multi-agent-systems` },
    ],
  },
  {
    id: "content-generation",
    title: "Content generation: text, images, video",
    explain: "AI that writes, draws and makes video, with a person checking what goes out.",
    status: "partly",
    lessons: [
      { course: HOMER, lesson: "Chapter 6, making your own model write", href: `${GH}/homer-ai/tree/main/notebooks/06_making_it_talk` },
    ],
  },
  {
    id: "conversational-ai",
    title: "Conversational AI and virtual assistants: chatbots, voice assistants",
    explain: "Chat and voice helpers that answer customers or staff and remember the conversation.",
    status: "partly",
    lessons: [
      { course: LANGCHAIN, lesson: "Lesson 9, persistence and memory", href: `${GH}/langchain-langgraph-course/tree/main/course/exercises/09` },
      { course: LANGCHAIN, lesson: "Lesson 15, running it as a service", href: `${GH}/langchain-langgraph-course/tree/main/course/exercises/15` },
      { course: AZURE, lesson: "Streaming a checked answer to a web app", href: `${GH}/senior-ai-engineer-labs/tree/main/course/exercises/53` },
    ],
  },
  {
    id: "text-analysis",
    title: "Text analysis: named-entity recognition (NER), sentiment analysis, summarisation",
    explain: "Finding names, places and feelings in text, and shortening it without changing the meaning.",
    status: "partly",
    lessons: [
      { course: HOMER, lesson: "Spotting complaints", href: `${GH}/homer-ai/blob/main/notebooks/10_advanced_your_domain/10_02_spotting_complaints.ipynb` },
      { course: PROMPTS, lesson: "Lesson 7, summarising and answering from a text", href: `${GH}/icode-course-prompt-engineering/tree/main/course/exercises/07` },
      { course: AZURE, lesson: "Enrich with a skillset", href: `${GH}/senior-ai-engineer-labs/tree/main/course/exercises/21` },
    ],
  },
  {
    id: "synthetic-data",
    title: "Synthetic data generation",
    explain: "Making realistic invented data for tests and training, with no real person's details in it.",
    status: "preparation",
    lessons: [],
  },
  {
    id: "semantic-search",
    title: "Semantic search and question answering: search, Q&A, enterprise knowledge bases",
    explain: "Search that finds what a question means, not only the words it uses, across a company's knowledge.",
    status: "taught",
    lessons: [
      { course: AZURE, lesson: "Embeddings and similarity", href: `${GH}/senior-ai-engineer-labs/tree/main/course/exercises/26` },
      { course: AZURE, lesson: "Hybrid search and rank fusion", href: `${GH}/senior-ai-engineer-labs/tree/main/course/exercises/31` },
      { course: AZURE, lesson: "Semantic ranker: reranking, captions and answers", href: `${GH}/senior-ai-engineer-labs/tree/main/course/exercises/32` },
      { course: HOMER, lesson: "Chunking and keyword search", href: `${GH}/homer-ai/blob/main/notebooks/09_advanced_grounded_answers/09_01_chunking_and_bm25.ipynb` },
    ],
  },
  {
    id: "hosting-models",
    title: "Hosting and deploying custom foundation models: cloud and edge",
    explain: "Running a model of your own on a cloud service or on a local device.",
    status: "partly",
    lessons: [
      { course: LANGCHAIN, lesson: "Lesson 1, a free model on your own computer", href: `${GH}/langchain-langgraph-course/tree/main/course/exercises/01` },
      { course: HOMER, lesson: "Serving your own model to an AI app", href: `${GH}/homer-ai/blob/main/notebooks/06_making_it_talk/06_03_the_mcp_server.ipynb` },
    ],
  },
];
