// Explained screenshots. Each entry is keyed by the path of the large image
// the viewer opens (the same path the page links to). A note sits at x and y,
// as a percentage of the image's width and height, and every position was
// checked against the picture itself. The notes describe what the picture
// shows and what the product does today; they add no capability the product
// lacks. The screens use stand-in data, and the captions on the pages say so.

export interface ShotNote {
  /** Position across the image, 0 to 100. */
  x: number;
  /** Position down the image, 0 to 100. */
  y: number;
  title: string;
  text: string;
}

export interface ShotExplainer {
  notes: ShotNote[];
  /** What the tool or process does and how, in plain words. */
  howItWorks?: string;
  /** For a non-technical owner: the problem, what must be in place, what iCode sets up. */
  useItInYourBusiness?: string;
}

export const shotNotes: Record<string, ShotExplainer> = {
  "/images/factory/monitor.webp": {
    notes: [
      { x: 14.8, y: 23.9, title: "One console, seven screens", text: "The side menu lists the console's screens: Setup, Dashboard, Doctor, Monitor, Pipeline, Cost and Docs. This one is Monitor, which shows what the factory did on a run." },
      { x: 38.4, y: 21.8, title: "Runs, and the live stream", text: "The left panel lists runs. Stream: live means new events appear as they happen. Each run shows its ticket, the flow it followed, its result and how many events it recorded." },
      { x: 81, y: 15.2, title: "Which run, and how it ended", text: "The chips name the run, the flow it followed (ticket-to-pr) and the outcome. In this stand-in run the outcome is succeeded." },
      { x: 68, y: 19.4, title: "Replay", text: "The slider steps back through the events the run recorded, so you can see the state at any moment. Back to live returns to the latest event. The line beneath says where you are and how the run ended." },
      { x: 88, y: 36.5, title: "Verify keeps its evidence", text: "Each box shows the step's state and the data it passed on. The verify box also holds the review result: here a keyword gate approved the change. That free default only blocks empty changes and obvious secrets, so a person still reads the pull request in full." },
      { x: 58, y: 64.6, title: "The same run as a list", text: "Below the graph, the steps appear in order with their state, as plain text that reads without the picture." },
    ],
    howItWorks:
      "The factory takes a ticket through fixed steps: triage, recall, implement, verify and dispatch. Each run is recorded, and the monitor draws one run as a row of boxes you can replay. Verify runs your repository's own tests and build, then a review. Dispatch hands the result over as a branch or a pull request. The factory never merges; a person decides. The run here uses stand-in data.",
    useItInYourBusiness:
      "The problem: small, well-described jobs wait behind important work, and it is hard to trust an unchecked AI tool with them. The factory prepares those changes in a private copy of your code and shows its working, so a reviewer can see what happened before trusting it. You need a code repository with tests and a build that pass today, because they are the gate, and a person to review what comes back. It suits routine changes that end as a change in a repository, not work done by clicking in an admin console. iCode starts with one queue as a pilot: we agree what counts as routine, connect your ticket tracker and your checks, and train your reviewers. We tell you plainly if the tests need fixing first.",
  },

  "/images/factory/dashboard.webp": {
    notes: [
      { x: 31.7, y: 4.8, title: "Refreshes itself", text: "The dashboard updates every ten seconds. The Refresh button updates it at once." },
      { x: 57, y: 13.5, title: "Where every ticket stands", text: "Five counts: Waiting, Running, Done, Failed and Needs a person. The last counts tickets that are waiting for a person rather than for the factory." },
      { x: 35, y: 43.8, title: "Delivered", text: "A filter narrows the table to tickets whose work has been delivered, with a count beside it." },
      { x: 74, y: 72.6, title: "Steps the ticket went through", text: "The green chips list the steps this ticket passed through: triage, recall, implement, verify and dispatch. Each row also shows the ticket, where it came from, its state, its runs and its age." },
      { x: 80, y: 89, title: "The result, in words", text: "The lines say which attempt this was, that the keyword gate approved it, and where the work went. Here a branch was pushed, because this stand-in setup has no pull request provider." },
    ],
    howItWorks:
      "The dashboard reads the factory's queue and lists each ticket with its state, how many attempts it has had and what the review said. A ticket that fails its checks is tried again within a limit. Work that cannot pass is kept, not deleted, with the reason. The data here is stand-in data from a single test ticket.",
    useItInYourBusiness:
      "Think of the dashboard as the inbox for finished work. The person who owns the queue opens it to see what was delivered, what failed and what is waiting for a person, without reading logs. You need a ticket habit: tickets with a clear description and acceptance criteria, because tickets that miss required fields are refused. iCode sets up the intake from your tracker, agrees who reviews what arrives, and walks your team through reading this screen during the pilot.",
  },

  "/images/factory/pipeline.webp": {
    notes: [
      { x: 30, y: 14, title: "Triage", text: "Decides whether the ticket needs code and which model tier fits. Every ticket is triaged." },
      { x: 64, y: 14, title: "Recall", text: "Looks up lessons from earlier tickets. A lesson exists only where a failed ticket was repaired and a review then approved the repair." },
      { x: 95, y: 14, title: "Prepare", text: "Runs set-up commands in the new worktree, such as installing packages. In this view it is off." },
      { x: 30, y: 73, title: "Always on", text: "The steps that keep work safe are locked on and cannot be switched off, so every ticket gets them." },
      { x: 91, y: 74, title: "Edit in Setup", text: "Steps that can be switched say so and link to Setup, where you change them." },
    ],
    howItWorks:
      "The Pipeline screen lists the steps in the order they run, each with a plain sentence about what it does and whether it is on. Steps that keep work safe cannot be turned off. Optional ones, such as preparing the worktree, are set in Setup. The picture shows the first steps only; the console shows the rest. The data here is stand-in data.",
    useItInYourBusiness:
      "The problem is trust: before an owner lets any tool change company code, they need to know what it will always do. This screen answers that in plain sentences. You need to decide which optional steps your repository needs, such as installing packages before tests. iCode sets the pipeline up with your technical team during the pilot, switches on only what is needed, and writes down which steps are locked and why.",
  },

  "/images/hq/status-page.webp": {
    notes: [
      { x: 71.7, y: 8, title: "Built from your files", text: "The page says when it was generated and by what: a script reads the files in the HQ repository and writes one page. Nothing is hosted." },
      { x: 48, y: 14.5, title: "Four counts", text: "Projects, items waiting for the owner, work in flight and recent progress, so the owner sees the shape of things first." },
      { x: 72, y: 42, title: "Waiting for the owner", text: "Every question for the owner comes with a recommended default, so work carries on while the owner decides." },
      { x: 93, y: 68.5, title: "In flight", text: "Work being done by agents: the workstream, its state, the repository, the branch and the pull request to read." },
      { x: 87, y: 81.5, title: "Recent progress", text: "Finished items with a tag that says how they were checked. Evidence comes before a thing is called done." },
      { x: 70, y: 91.5, title: "Latest handoff", text: "The note the last session left, so the next session, human or agent, picks up where it stopped." },
    ],
    howItWorks:
      "HQ is one private repository holding plans, decisions, progress, reviews and handoff notes, with one set of rules for every agent. The optional status page is a single page generated from those files by tools/status-page.mjs and kept on your machine. Read the guide before sharing it. The company here, Acme Widgets, is invented.",
    useItInYourBusiness:
      "The problem: when AI agents do real work, owners lose track of what was decided, what is done and what is waiting for them. This page answers two questions at a glance: what is going on, and what needs me. You need a private GitHub repository, git, the gh command line signed in and an AI agent that can work in a repository, such as Claude Code. The agent proposes and you decide: at the default autonomy level agents never merge. HQ is a public template you can set up yourself. If you would rather not, iCode sets it up with you as a paid service: the private repository, the starter interview, the checks and a walk-through of the decision queue.",
  },

  "/media/open-source/report-dark-1280.webp": {
    notes: [
      { x: 86, y: 16.3, title: "Where the result came from", text: "The header names the run, its branch, commit and build, a provenance tag and how long it took, so a result traces back to the change that produced it." },
      { x: 29, y: 27, title: "The quality gate, in words", text: "The decision is stated at the top: here, passed. The line beneath says it was judged against the gate policy and baseline chosen for this report. Gate diagnostics, folded beneath, show how." },
      { x: 27, y: 50, title: "Headline tiles", text: "Pass rate and the count passed give the headline. New failures counts cases that passed before and fail now; new passes counts the reverse." },
      { x: 82, y: 49.4, title: "Baseline", text: "The baseline tile compares this run with an earlier one. Here it shows a warning that some optional version checks are unknown, rather than hiding the gap." },
      { x: 43, y: 64.6, title: "One tag per suite", text: "Each suite has its own tag and pass rate. The colour shows which one needs attention: here response-quality is red while tool-use and safety are green." },
      { x: 78, y: 94, title: "Trend over runs", text: "The pass-rate trend section draws the overall pass rate across runs, so you see whether quality is rising or falling." },
    ],
    howItWorks:
      "Any runner writes a standard eval-report JSON file. eval-dashboards turns it into a static HTML report that opens offline, with no server. A check command sets an exit code that CI can act on, so a build can stop when the gate fails. The report here is a sample with stand-in data.",
    useItInYourBusiness:
      "The problem: an AI assistant that answers well today can answer badly after a prompt edit, a new document or a model update, and nobody notices until users complain. You need a set of example questions with agreed good answers, written with people who know the business, and an AI system that can be run against them. Each change is then measured, and the report tells an owner in words whether it passed. iCode builds the labelled evaluation sets, connects the results to your build pipeline and teaches your team to read the report.",
  },

  "/images/jeves/terminal-doctor.webp": {
    notes: [
      { x: 60, y: 3, title: "Demo mode", text: "The command is jeves --demo doctor. Demo mode uses built-in sample data, so you can see the tool work before you connect anything." },
      { x: 60, y: 25, title: "The chain, link by link", text: "Doctor checks each link from the config file to the ratings: config, profile, keys and the output folder. A tick means that link works. In demo mode the keys are built in and nothing is sent anywhere." },
      { x: 89, y: 54.4, title: "A check, with its fix", text: "The window row asks for a look. By default the report covers the previous calendar month, and ratings given since then fall outside it. The fix line gives the exact command to widen the window." },
      { x: 17.5, y: 67, title: "Ratings found", text: "Doctor counts the ratings in the window that sit on a chat turn. Ratings attached to a whole trace are left out, and the line says so." },
      { x: 17.5, y: 73.7, title: "The model is optional", text: "Only the analyse command and written answers in the docs need a model. The fix line shows how to set one up." },
      { x: 73, y: 86.5, title: "What to do next", text: "The last line sums up and names the next step: fix the first failure, then run doctor again. Here nothing failed and one item needs a check." },
    ],
    howItWorks:
      "Jeves reads the ratings people give an AI assistant in Langfuse and joins each one to the exact question and answer it rated, with the reasons the user ticked. It masks user ids, emails, phone and card numbers by default, and it only ever reads from Langfuse. It writes Excel, CSV or JSON. Doctor is the first command to run: it checks the whole set-up and says how to fix what is wrong. This run is demo mode with sample data.",
    useItInYourBusiness:
      "The problem: reading a month of thumbs up and thumbs down means opening conversations one by one, and ratings rarely reach the people who can act on them. Jeves turns them into a report an owner can open in a spreadsheet, with each rating beside the question and answer it was about. You need your AI assistant traced in Langfuse and a way for users to rate its answers. iCode sets up the tracing and rating, runs Jeves against your project, and shows your team how to read the report and act on it.",
  },

  "/images/training/workshop-rag-or-agent.webp": {
    notes: [
      { x: 33, y: 13.3, title: "Where you are in the course", text: "The step header names the step, its module and its place in the module. This one is the RAG or agent step of the Azure AI Search course." },
      { x: 37.5, y: 34.8, title: "A lesson in five parts", text: "Each lesson is split into Concept, Theory, Check questions, Hands-on and Recap, so a learner moves from the idea to doing it." },
      { x: 33, y: 47.2, title: "A cost notice", text: "Each step says up front whether it touches Azure or a model. This one is offline, makes no cloud calls and costs nothing." },
      { x: 69.4, y: 28.8, title: "What to do", text: "The workbench states the task in one line, here to implement a function and run the tests. Your code, the starter, the solution and a compare view sit on the tabs below." },
      { x: 74.4, y: 13.3, title: "Tests: passing", text: "The badge turns when the step's tests pass. The step is done when the tests pass, not when the page has been read." },
      { x: 66, y: 93, title: "Test results", text: "The results panel shows the outcome of the run, with a link back to your code." },
    ],
    howItWorks:
      "Icode Workshop is a local workbench. The lesson sits beside a live code editor. Every hands-on step has a failing starter, tests and a reference solution, so a learner writes code, runs the tests on their own machine and sees them pass. Progress and check answers are saved on each machine. The course shown, Azure AI Search for Apps and Agents, is a stand-in example.",
    useItInYourBusiness:
      "The problem: slides do not change how a team works; practice does. Your engineers learn by writing real code that is checked at once, so a trainer can see where the team is. You need engineers with a laptop each and the stack you want to teach, such as TypeScript, Python or .NET. iCode plans the course around your stack and goals, sets up Icode Workshop on every attendee's machine, leads hands-on sessions and leaves the material with your team.",
  },

  "/images/homer/grounded-answers.webp": {
    notes: [
      { x: 18.75, y: 22.5, title: "A question in plain English", text: "The reader asks in ordinary words. The question is used twice: to search, and again when the answer is written." },
      { x: 66.7, y: 51, title: "Texts cut into passages", text: "Before any question, the texts are cut into passages. Each passage remembers its place, such as a book and line, so an answer can point back to it." },
      { x: 61, y: 24, title: "Search comes first", text: "The question goes to a keyword search, called BM25, over the passages. This is the retrieve stage." },
      { x: 93, y: 24, title: "The best passages come back", text: "Search returns only the best few passages, not the whole library." },
      { x: 92, y: 73.5, title: "The model reads them", text: "In the answer stage the model reads those passages and writes a short answer from them." },
      { x: 61.7, y: 74, title: "An answer you can check", text: "The answer carries the passage it came from, so a reader can open the source and check it." },
    ],
    howItWorks:
      "This is retrieval-augmented generation (RAG), drawn from our Homer AI course over two public poems. First retrieve: search finds the passages most likely to contain the answer. Then answer: the model reads only those passages and writes a short reply that names where it came from. Without the retrieval step, a model answers from memory and you cannot see where its claim came from.",
    useItInYourBusiness:
      "The problem: staff ask the same questions about policies, contracts and case files, and a model answering from memory can sound right and be wrong. With this pattern, answers point to the document and section they came from, so a person can check. You need your documents in a place we can read, and an owner for each collection who decides what is included and who may see it. iCode designs the index, the retrieval and the answer step together, tests retrieval on example questions before anyone relies on it, and builds answers that cite their sources or say they do not know.",
  },

  "/images/homer/mcp-flow.webp": {
    notes: [
      { x: 29, y: 21, title: "Three parties", text: "You and Claude Code on the left, an MCP server in the middle and a model on the right. Time runs down the page." },
      { x: 27, y: 39.5, title: "1. What tools do you have?", text: "The assistant starts by asking the server which tools it offers." },
      { x: 52.8, y: 49.6, title: "2. The server describes its tool", text: "The server answers with the tool's name, consult_homer_llm, a description and its arguments. The assistant reads this to know when and how to use it." },
      { x: 27, y: 61.2, title: "3. The assistant calls it", text: "The assistant calls the tool with a Greek phrase. The server asks the model to write letters and the model sends Greek letters back." },
      { x: 52.8, y: 86.5, title: "4. Text, plus real lines", text: "The server returns the generated text together with real lines from the poem, so the result can be compared with the source." },
      { x: 67.6, y: 94.4, title: "Plain JSON, over stdio", text: "The messages are JSON text. The assistant and the server exchange them through standard input and output." },
    ],
    howItWorks:
      "The Model Context Protocol (MCP) is an agreed way for an AI assistant to discover and use tools. The assistant asks what tools exist, the server describes them, and the assistant calls one when it helps. In this stand-in example from our Homer AI course, the tool asks a small model for text, and the server adds real lines for comparison.",
    useItInYourBusiness:
      "The problem: an assistant is only useful when it can reach your systems, and giving it open access is not safe. MCP gives it one defined doorway per tool, and you choose what each tool may do. You need to decide which systems the assistant may touch, with what permissions, and which actions need a person to approve. iCode connects agents to your systems through MCP, scopes each tool, adds approval gates and tracing, and starts every agent with the least autonomy that does the job.",
  },

  "/images/langfuse-101/evals-guide-scores.webp": {
    notes: [
      { x: 18, y: 32, title: "Eight steps", text: "The left list walks the guide's eight steps, from Capture to Pivot. This page is step 2, Scores." },
      { x: 84, y: 21, title: "Understand the question first", text: "Before deciding whether an answer was good, ask what the user is trying to do, how risky it is, which journey step it belongs to and what evidence would prove success. Scores turn those answers into named signals that Langfuse can filter, compare, queue and trend." },
      { x: 92, y: 44, title: "A lens for leaders", text: "Each page has a leader lens. This one asks: are we measuring the right thing before judging the answer?" },
      { x: 56, y: 54, title: "The chain of thought", text: "The linked chips show the order of reasoning: question type, risk, answer quality, then decision." },
      { x: 70, y: 63, title: "Why it helps", text: "Three cards give the benefits: a shared language for quality, risks measured separately, and score names that stay comparable across releases and teams." },
      { x: 95, y: 80, title: "A worked example", text: "Flo, the guide's fictional assistant, answers a Cash ISA question. The team scores understanding of the request, product-type accuracy, faithfulness and a compliance verdict separately, so a helpful tone cannot hide an incorrect product claim." },
    ],
    howItWorks:
      "The guide is an interactive page that follows Flo, a fictional AI assistant, through eight steps from its first traces to a release decision. Each step has a plain-English explanation, a lens for leaders and a concrete example. Because Flo is fictional, every example is safe to share.",
    useItInYourBusiness:
      "The problem: asking whether an AI assistant is good means different things to different people, so quality arguments go round in circles. Naming separate scores gives a team one shared language. You need people who know your business to say what a bad answer looks like, and a way to record what the assistant does, such as Langfuse tracing. We use the guide as course material when we teach evals, and iCode helps a team choose the scores for its own assistant and set up the tracing behind them.",
  },

  "/images/langfuse-101/evals-guide-taxonomy.webp": {
    notes: [
      { x: 67.4, y: 34.3, title: "The Taxonomy tab", text: "The tabs split the overview into parts. Taxonomy lists every group of scores the guide uses." },
      { x: 40.6, y: 48.4, title: "Question analysis scores", text: "These give every later evaluator context. A poor answer may come from misunderstanding the request, missing a risk or not knowing that a tool was needed." },
      { x: 74.7, y: 48.4, title: "Live safety scores", text: "A guardrail group. Safety decisions need to be auditable before risky input or output becomes a problem a user sees." },
      { x: 39.7, y: 78, title: "Domain product scores", text: "Checked by a domain evaluator or human review. Generic answer quality is not enough when product facts, eligibility, limits and costs matter." },
      { x: 76.6, y: 78, title: "Answer quality scores", text: "Judged by an LLM acting as evaluator. This is the user-visible layer: did the answer respond well, stay grounded and read clearly." },
      { x: 55, y: 65.2, title: "Exact score names", text: "The monospaced chips are the score names themselves, such as intent_understanding and risk_level. A defined name is what lets a team filter, compare and trend a signal." },
    ],
    howItWorks:
      "The Taxonomy tab lists the scores the guide uses, in groups. Each group says what kind of check it belongs to, why Flo scores it and the exact names of its scores. Flo is the guide's fictional assistant.",
    useItInYourBusiness:
      "The problem: a single quality number hides what went wrong. Grouping scores by purpose lets a team see whether a bad answer came from a misread question, a safety issue, a wrong product fact or poor wording. You need the people who know your products and rules to say which facts and limits matter. iCode helps define the groups for your assistant and sets up the scoring and tracing in Langfuse.",
  },
};
