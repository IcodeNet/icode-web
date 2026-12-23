/**
 * The six solution areas shown on the home page (W17, 23 Dec 2026). Each has
 * one plain-English sentence and a link to the closest page that already
 * exists on the site: no area has a page of its own yet.
 *
 * `href` is a site-relative path; the page adds the base path with url().
 * `linkText` is the visible link, written to make sense on its own.
 */
export interface SolutionArea {
  title: string;
  text: string;
  href: string;
  linkText: string;
}

export const SOLUTION_AREAS: SolutionArea[] = [
  {
    title: "Business automation",
    text: "Agents take the repetitive steps out of a process, such as looking things up, checking and copying between systems, and a person can approve the steps that matter.",
    href: "/work/automations/",
    linkText: "See the workflow automations we build",
  },
  {
    title: "AI customer service",
    text: "An assistant answers your customers from their own records, and every answer is checked against the evidence before it reaches them.",
    href: "/work/eunomia/",
    linkText: "How Eunomia, our product offered to clients as a pilot, checks every answer",
  },
  {
    title: "Enterprise knowledge AI",
    text: "Your people ask questions in plain words and get answers from your own documents, with the source of each answer shown. This is called RAG: the system finds the evidence first, then answers from it.",
    href: "/services/rag-and-knowledge-systems/",
    linkText: "About RAG and knowledge systems",
  },
  {
    title: "AI software engineering",
    text: "AI agents prepare routine changes to your software and check them against your own tests, and a person always decides what goes live.",
    href: "/services/ai-software-factory/",
    linkText: "About the AI Software Factory",
  },
  {
    title: "Governance and assurance",
    text: "We check how your AI-built software is made and controlled, and tell you in plain English what to fix first.",
    href: "/ai-assurance/",
    linkText: "About the AI Engineering Assurance Audit",
  },
  {
    title: "Corporate AI training",
    text: "Hands-on courses where your team learns to build and use AI tools by writing and testing real code.",
    href: "/training/",
    linkText: "See the training we offer",
  },
];
