// Narration of the self-hosted films, word for word from their scripts, in
// scene order. The caption files in public/media/*.vtt carry the same text
// with timings taken from each film's build plan. A transcript must match the
// audio, so the lines are never edited after a film is published; a `note`
// shown above them adds iCode's own current wording and links instead.
export interface Transcript {
  name: string;
  title: string;
  back: string;
  note?: { text: string; links: { label: string; href: string }[] };
  lines: string[];
}

export const transcripts: Transcript[] = [
  {
    name: "eunomia-platforms",
    title: "Eunomia for savings platforms",
    back: "/work/eunomia/",
    lines: [
      "This is Eunomia: a savings concierge you can put in front of your customers, and stand behind.",
      "Your customers ask about their own money. One invented figure is a complaint, and a conduct risk. The regulator's good practice is clear: keep chatbots to approved sources. Eunomia is built that way.",
      "Customers ask in plain words, and get exact figures from their own records, set against your products.",
      "Every rate comes straight from your product catalogue, with its source and the time it was read, so no rate is ever made up.",
      "Anything outside its remit, or any attempt to bend its rules, is politely declined. And with one click, the customer can ask for a person to review the answer.",
      "Where it goes further, it asks first. To sketch how savings could be spread, the customer gives consent and picks a risk profile. Then nothing is worked out until your reviewer has checked it.",
      "Once your reviewer approves, the illustration appears: clearly not a recommendation, with the consent wording and the reviewer named.",
      "Every turn is traced for your audit trail. This one stopped at the approval checkpoint, and records the policy decision, the data version and the prompt versions behind it.",
      "Underneath is a deterministic control loop. Ten checked steps on every answer. Rules decide what happens, so no model improvises with your customers' money.",
      "Before any release, a panel of local models is tested for grounded answers. In its latest run, the gate caught eighteen wrong figures and blocked the release. Withhold the evidence, and it blocks every model. Nothing ships until every model passes.",
      "In production, when a quality alert fires in Langfuse, Eunomia pauses every live model, and answers from its checked offline path until the alert eases, so customers still get a checked answer.",
      "Your costs stay predictable. Most questions never reach a model. Paid models run only for invited users, within a daily allowance and a monthly ceiling. Local models cost nothing.",
      "It fits your stack. Choose hosted or local models by configuration, and restyle the interface to your brand from shared design tokens.",
      "Coming next: client bundles that plug in your own content, tools and branding, alerts to your team's channels, and an assurance pack for your compliance team.",
      "Eunomia. Every answer checked, before it reaches your customer.",
    ],
  },
  {
    name: "homer-ai-overview",
    title: "Homer AI: why build a tiny LLM",
    back: "/work/homer-ai/",
    note: {
      text: "Homer AI is a course from the iCode team, which we assemble for each project. Below is the film's narration as spoken, by the course's author. The course repository and the film are linked on the Homer AI page, and Ask Byron, the Langfuse reporter and the book each have a page on this site.",
      links: [
        { label: "Homer AI", href: "/work/homer-ai/" },
        { label: "Ask Byron", href: "/work/ask-byron/" },
        { label: "The Langfuse reporter", href: "/work/jeves/" },
        { label: "The book: Building Trustworthy AI Agents", href: "/work/sovereign-hub/" },
      ],
    },
    lines: [
      "Why would you train your own LLM, when Claude already exists?",
      "Because building one, even a tiny one, is the fastest way to understand what every AI agent is built on. This one was trained on a laptop.",
      "Companies want their own models for three reasons. Their data stays in house. They can test it and explain it. And no supplier can change it, or its price, overnight.",
      "Homer AI is a free course that builds one from scratch, on Homer's Greek, on an ordinary laptop. Five steps.",
      "Step one. Text becomes numbers. One Greek word becomes five numbers the model can learn from.",
      "Step two. Attention: each letter learns which earlier letters matter.",
      "Step three. Stack those blocks into a full GPT. Eight hundred and thirty five thousand weights, every one of them yours.",
      "Step four. Train it in about three minutes, then test it on text it has never seen. That's an eval, the same habit that keeps AI agents honest.",
      "Then measure it against simple baselines. Random guessing scores 4.92. Counting letters, 2.99. Our GPT, 2.27. That's a benchmark.",
      "Step five. Through MCP, Claude calls your own model as a tool, exactly the way an agent calls any tool.",
      "Homer AI was created by Byron Thanopoulos. He helps companies build AI agents they can trust: evals that catch mistakes before customers do, and private models connected to their own tools.",
      "Homer AI, Ask Byron, his field guide to trustworthy AI agents, and his Langfuse reporter are all linked on Byron's profile. If your team is building AI agents, get in touch.",
    ],
  },
];
