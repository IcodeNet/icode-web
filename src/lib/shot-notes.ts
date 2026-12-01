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
  /** A short heading for the viewer. Without one, the viewer uses the caption. */
  title?: string;
  notes: ShotNote[];
  /** What the tool or process does and how, in plain words. */
  howItWorks?: string;
  /** For a non-technical owner: the problem, what must be in place, what iCode sets up. */
  useItInYourBusiness?: string;
}

export const shotNotes: Record<string, ShotExplainer> = {
  "/images/factory/monitor.webp": {
    title: "The factory's run monitor",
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
    title: "The factory's dashboard",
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

  "/images/factory/ui-dashboard.webp": {
    title: "The factory's dashboard",
    notes: [
      { x: 16.5, y: 17.3, title: "One console, seven screens", text: "The side menu lists the console's screens: Setup, Dashboard, Doctor, Monitor, Pipeline, Cost and Docs. This one is Dashboard." },
      { x: 36, y: 42, title: "Send a ticket", text: "A ticket is a piece of work with a title and a description. The factory edits code in its own worktree and opens a branch or a pull request." },
      { x: 48.4, y: 50.1, title: "Refreshes itself", text: "The dashboard updates every ten seconds. The Refresh button updates it at once." },
      { x: 64.5, y: 55.6, title: "Where every ticket stands", text: "Five counts: Waiting, Running, Done, Failed and Needs a person. The last counts tickets that are waiting for a person rather than for the factory." },
      { x: 89.8, y: 72.9, title: "Each ticket, in a row", text: "Each row shows the ticket, where it came from, its state, how many tries it has had, its age and what it asked for." },
      { x: 34.4, y: 81, title: "Scans draft, a person sends", text: "An idle scan looks for work and drafts tickets. Here it found two things and drafted two tickets, and sent none: a person decides." },
    ],
    howItWorks:
      "The dashboard reads the factory's queue and lists each ticket with its state, how many tries it has had and what it asked for. A ticket that fails its checks is tried again within a limit. Work that cannot pass is kept, not deleted, with the reason. Scans run when the factory is idle and draft tickets for a person to send. The data here is stand-in data from a single test ticket.",
    useItInYourBusiness:
      "Think of the dashboard as the inbox for finished work. The person who owns the queue opens it to see what was delivered, what failed and what is waiting for a person, without reading logs. You need a ticket habit: tickets with a clear description and acceptance criteria, because tickets that miss required fields are refused. iCode sets up the intake from your tracker, agrees who reviews what arrives, and walks your team through reading this screen during the pilot.",
  },

  "/images/factory/pipeline.webp": {
    title: "The factory's pipeline steps",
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
    title: "The HQ status page",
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
    title: "An eval-dashboards report",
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
    title: "Jeves doctor, in demo mode",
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
    title: "A lesson in Icode Workshop",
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
    title: "Retrieve first, then answer",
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
    title: "An agent calling a tool over MCP",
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
    title: "The evals guide: Scores",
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
    title: "The evals guide: Taxonomy",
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

  // Ask Byron. These five are light-theme placeholders that will be replaced,
  // so the marker positions below are approximate: check them again against
  // the new pictures when they land.
  "/images/ask-byron/evals-hero.webp": {
    title: "Ask Byron's quality page",
    notes: [
      { x: 34, y: 10.6, title: "Quality, as its own page", text: "The assistant has a page that explains how its answers are measured, written for anyone who wants to check rather than take it on trust." },
      { x: 40, y: 35.5, title: "Checked on every change", text: "A fixed set of questions with agreed answers, called a golden set, runs on every change. Pull requests check the wiring offline; changes to main also check live retrieval and whether answers stay grounded in the sources." },
      { x: 79, y: 44.5, title: "The parts, named", text: "The chips name the parts the page explains: the golden set, the offline checks in CI, the live gates, the shared judge that scores answers, and the diff against a baseline." },
      { x: 34, y: 65, title: "Results, or how it works", text: "Two tabs: Live results shows the latest report, and How it works walks through the method step by step." },
      { x: 42, y: 79.5, title: "A live dashboard", text: "The dashboard is generated by eval-dashboards from the latest eval run on every deploy, so the page shows what was measured, not what was hoped for." },
      { x: 88, y: 90, title: "The full report", text: "The button opens the complete report, with the score groups, gates, suites, evidence for each row and the comparison with the baseline." },
    ],
    howItWorks:
      "Ask Byron is a live assistant that answers questions from an indexed knowledge base. Its quality is treated as part of the build: fixed questions run on every change, numeric gates decide whether a change passes, and a saved baseline shows what got better or worse. This page explains the method and links to the live report. The screens run with test data.",
    useItInYourBusiness:
      "The problem: a chat assistant can look fine in a demo and still give wrong answers after a small change, and nobody notices until a customer does. Publishing how answers are checked, and the latest result, builds trust with the people who rely on it. You need a set of real questions with answers your experts agree are right, and a build pipeline the checks can run in. iCode writes the question set with your team, sets the gates, and puts the report where your owners can read it.",
  },

  "/images/ask-byron/evals-how.webp": {
    title: "How Ask Byron's checks work",
    notes: [
      { x: 92, y: 11, title: "The method, in eight parts", text: "The tabs walk from the problem through offline and live checks, the pipeline, the suites, the workflows, the shared judge and the regression diff, to a recap." },
      { x: 84, y: 40, title: "The problem first", text: "The page opens with the problem it solves: checking a few answers by hand does not catch a slow decline in retrieval." },
      { x: 70, y: 62.6, title: "Quality as infrastructure", text: "The answer is three things kept in the repository: fixed questions, numeric gates, and a committed baseline to compare each run with." },
      { x: 55, y: 86.5, title: "The promise, in one line", text: "Every merge proves the wiring still holds, and every deploy to main proves quality still meets its floors for recall, refusal and groundedness." },
    ],
    howItWorks:
      "The How it works tab explains each part of Ask Byron's quality checks in order. Changes that do not touch the cloud are checked offline on every pull request. Changes to main also run live checks against the search index and the model, and each result is compared with the saved baseline. The screens run with test data.",
    useItInYourBusiness:
      "The problem: content changes, index settings and model updates can each break answers quietly. Writing down what must always hold, and checking it on every change, turns that worry into a gate. You need agreed floors, such as how often the right document is found and how often the assistant rightly says no. iCode helps choose those floors with your team and wires them into your pipeline.",
  },

  "/images/ask-byron/mcp-flow.webp": {
    title: "How Ask Byron answers",
    notes: [
      { x: 4, y: 15, title: "You ask", text: "The visitor types a question or picks one of the assistant's tools." },
      { x: 30, y: 30, title: "Into the assistant", text: "The request goes to the assistant, never straight to the model." },
      { x: 37, y: 15, title: "RAG or a tool", text: "The assistant either searches for passages and answers from them (RAG) or calls a tool over MCP. It runs on Azure: Azure AI Search for the index and Azure OpenAI for the model." },
      { x: 71.5, y: 30, title: "Only indexed sources", text: "Answers come from what has been indexed, not from the model's memory." },
      { x: 78, y: 15, title: "The knowledge base", text: "The indexed collection the assistant may answer from. Anything outside it gets a polite refusal." },
    ],
    howItWorks:
      "The flow is short on purpose. A question goes to the assistant, which decides whether to search the index or call a tool, then answers only from what it found. Guards run before and after the model, so off-topic or hostile questions are turned away cheaply. The screens run with test data.",
    useItInYourBusiness:
      "The problem: staff and customers ask questions whose answers sit in your own documents, and a general chatbot does not know them. An assistant that answers only from an index you control gives answers you can check. You need the documents, someone who owns each collection, and an Azure subscription or another cloud. iCode builds the index, the assistant and its guards, and agrees with you what it may and may not answer.",
  },

  "/images/ask-byron/pipeline-rail.webp": {
    title: "Ask Byron's pipeline rail",
    notes: [
      { x: 10.5, y: 25, title: "Guard", text: "The first stage checks the question before anything costly runs, and turns away off-topic or hostile input." },
      { x: 26, y: 25, title: "Vector and search", text: "The question is turned into a vector, then a hybrid search, by keywords and by meaning, finds candidate passages." },
      { x: 57.5, y: 25, title: "Rank", text: "Ranking keeps only the best few passages, so the model reads a short, relevant context." },
      { x: 73.5, y: 30, title: "Tools", text: "When the question needs a tool, such as a lookup over MCP, it runs here." },
      { x: 93, y: 25, title: "The model", text: "The model writes the answer from the ranked passages. The clock and bar under each stage show its timing." },
    ],
    howItWorks:
      "The rail sits above the chat and ticks each stage as it completes, so a visitor sees what the assistant did, in order, while the answer arrives. Each stage has a small timer bar. The screens run with test data.",
    useItInYourBusiness:
      "The problem: people do not trust an answer when they cannot see how it was made. Showing each stage, and how long it took, makes the assistant easier to trust and easier to fix when one stage is slow. You need an assistant built in clear stages that report as they run. iCode builds assistants that way and adds the tracing behind the rail, so your team sees the same view.",
  },

  "/images/ask-byron/pipeline-trace.webp": {
    title: "Ask Byron's pipeline log",
    notes: [
      { x: 88, y: 3, title: "A numbered event", text: "Every line of the log is an event with a time, a number and a stage. Here, event 6 is search, and it is done." },
      { x: 50, y: 17.5, title: "What search found", text: "Hybrid search returned three hits in 120 milliseconds, with the best score shown, so a weak match is easy to spot." },
      { x: 90, y: 29, title: "Ranking starts", text: "Ranking takes the hits and decides which go to the model." },
      { x: 88, y: 46, title: "Three passages chosen", text: "The top three passages are selected as context for the model, in 10 milliseconds." },
      { x: 88, y: 76, title: "First words, fast", text: "The answer streams. The first token arrives 140 milliseconds after the model starts, so the visitor sees text quickly." },
      { x: 75, y: 93, title: "Answer complete", text: "The grounded answer is complete. The coloured bar on the left marks each event's state: done, started or in progress." },
    ],
    howItWorks:
      "The pipeline log lists the same stages as the rail, as timed events. Each event says which stage it belongs to, whether it started, progressed or finished, and how long it took. The screens run with test data.",
    useItInYourBusiness:
      "The problem: when an answer is wrong or slow, teams guess at the cause. A timed log of every stage shows whether search found the wrong passages, ranking dropped the right one or the model was slow. You need tracing switched on in the assistant and a place to keep the logs. iCode sets up the tracing and shows your team how to read it when something goes wrong.",
  },

  "/media/open-source/ab-eval-overview-1280.webp": {
    title: "Ask Byron's eval report",
    notes: [
      { x: 82, y: 24, title: "Traceable to one change", text: "The header names the run, the time, the branch, the commit and a hash of the suite manifests, so the result points back to exactly what was tested." },
      { x: 19, y: 46, title: "Pass rate", text: "The headline: every check in this run passed. Beside it, the count: 39 of 39." },
      { x: 50, y: 47, title: "New failures", text: "Checks that passed before and fail now. This is the number a release gate watches most closely." },
      { x: 92, y: 47, title: "Baseline, stated plainly", text: "This run was not compared with a baseline, and the tile says so rather than leaving a gap that looks like a pass." },
      { x: 40, y: 67, title: "One tag per suite", text: "Each suite has its own tag: structure, scope guard, MCP routing, three kinds of tool call, sensitive disclosure, prompt-injection resilience and content safety." },
      { x: 75, y: 89.6, title: "Details, folded", text: "Run metadata and the gate policy sit folded below, for anyone who wants to see how the decision was reached." },
    ],
    howItWorks:
      "Ask Byron's eval runner writes a standard eval-report JSON file, and eval-dashboards turns it into this static report. The same command runs in its deploy, so the report on this page is the kind the deploy produces. It opens offline and needs no server.",
    useItInYourBusiness:
      "The problem: an AI feature needs the same evidence as any other release, and a chat demo is not evidence. A report like this gives an owner one page that says whether the release is safe to ship, with each kind of risk checked separately. You need suites of example questions for the risks that matter to you, such as safety and disclosure. iCode writes the suites with your team and connects the report to your release process.",
  },

  "/media/open-source/ab-eval-suites-1280.webp": {
    title: "The suite table",
    notes: [
      { x: 40, y: 5.5, title: "The total, first", text: "The summary line gives the number of suites and the checks passed across them, before any detail." },
      { x: 30, y: 32, title: "One row per suite", text: "Each suite is a row. Scope guard is the largest here, with twelve checks that the assistant stays on topic." },
      { x: 66, y: 50, title: "Passed and failed", text: "The counts sit side by side, so a single failure stands out in its own row." },
      { x: 92, y: 41, title: "Pass rate, as a bar", text: "Each row has a bar and a percentage, so a weak suite is visible at a glance." },
      { x: 24, y: 77, title: "Safety, checked apart", text: "Sensitive disclosure, prompt-injection resilience and content safety are their own suites, so a good average cannot hide a safety failure." },
    ],
    howItWorks:
      "The suite table is part of the same eval-dashboards report. It lists every suite with its total, passed and failed counts and its pass rate. A gate can set a floor per suite, not only for the run as a whole.",
    useItInYourBusiness:
      "The problem: one overall score can look healthy while one important kind of check is failing. Splitting checks into suites lets an owner see, for example, that safety holds even when wording dips. You need to decide which risks deserve their own suite. iCode helps you choose them and writes the first checks for each.",
  },

  "/media/open-source/history-trend-1100.webp": {
    title: "Eval history over many runs",
    notes: [
      { x: 46, y: 11.5, title: "A static history page", text: "The history page is built from past reports. It works offline, like the reports themselves." },
      { x: 28, y: 21, title: "Runs in range", text: "How many runs the page covers. Here, 26 runs of sample data." },
      { x: 86, y: 21, title: "Change over the range", text: "How far the pass rate moved from the first run to the latest, in points." },
      { x: 45.5, y: 46, title: "A dip stands out", text: "The line chart draws the pass rate per run. A drop is easy to see, and so is how many runs it took to recover." },
      { x: 70, y: 46, title: "A branch that slipped", text: "This dip is a run on a feature branch. The table below lists it: 77.3%, with 17 failures." },
      { x: 68, y: 97, title: "Every run, in a table", text: "The table lists each run with its date, branch, pass rate and failures, newest first." },
    ],
    howItWorks:
      "eval-dashboards keeps a history of runs and draws it as a trend and a table. Each point is one report, so a team can link a dip to the branch and change that caused it. The history here is sample data.",
    useItInYourBusiness:
      "The problem: AI quality drifts slowly, and a single report cannot show a trend. A history shows whether each release made the assistant better or worse, and when. You need the eval reports kept from each run, which the build pipeline can do. iCode sets up the history alongside the report and helps your team review it at each release.",
  },

  "/images/homer/word-journey.webp": {
    title: "One word through a tiny model",
    notes: [
      { x: 70, y: 23, title: "The text", text: "A Greek word from the poem, split into its letters. The model works one character at a time." },
      { x: 66, y: 31.7, title: "The tokenizer", text: "A tokenizer turns each letter into a number, built in chapter 2 of the course." },
      { x: 70, y: 39.5, title: "Numbers, not letters", text: "The model only ever sees these numbers. Each letter always gets the same one." },
      { x: 64, y: 60, title: "The model's chances", text: "The model scores every possible next character. Here a space is most likely, at 0.26, ahead of two letters." },
      { x: 73.5, y: 83, title: "Add the best guess", text: "The best guess is added to the text, highlighted in green, and the model guesses again from there." },
      { x: 57, y: 91.5, title: "And so on", text: "Repeated, one character at a time, this is how the model writes a line." },
    ],
    howItWorks:
      "This diagram from our Homer AI course follows one word through a tiny language model built from scratch. Text becomes numbers, the model scores what comes next, and the best guess is added before it guesses again. Large models work the same way, with far more data and much larger pieces of text.",
    useItInYourBusiness:
      "The problem: teams are asked to rely on language models without knowing what they do, so they either trust them too much or not at all. Seeing a tiny model work step by step shows why a model can sound sure and still be wrong. You need engineers with a laptop and a few hours. iCode runs the course as hands-on training, so your team builds the model itself and leaves knowing where its limits are.",
  },

  "/images/hq/readme.webp": {
    title: "The HQ template's README",
    notes: [
      { x: 72, y: 7.5, title: "What it is", text: "HQ is a GitHub template for a company's AI head office: one private repository and one set of rules for every agent." },
      { x: 46, y: 20, title: "You stay in charge", text: "You paste one starter prompt, the agent interviews you and proposes your first plan as a pull request. The agent proposes; you decide." },
      { x: 25, y: 31, title: "Who it is for", text: "Technical owners and small teams who are happy with git and GitHub and already use an AI coding agent." },
      { x: 74, y: 46.8, title: "Or have it set up", text: "If you would rather not set it up yourself, iCode offers a paid setup service." },
      { x: 27, y: 51.8, title: "What you get", text: "Rules for every agent, a decision queue with a recommended default for each question, a paper trail, and safe defaults: at the default autonomy level, agents never merge." },
      { x: 34, y: 78.5, title: "What it does not do", text: "It says plainly what it is not: it does not replace your judgement, schedule work by itself, make you compliant or host anything." },
    ],
    howItWorks:
      "The README is the first thing a new user reads. It explains what HQ holds, who it suits, what you get and what it does not do, and links to the rule files every agent follows. Everything is plain files in your own repository.",
    useItInYourBusiness:
      "The problem: once agents do real work, decisions and progress scatter across chats and nobody can say what was agreed. HQ keeps it all in one repository with clear rules. You need a private GitHub repository, git and an AI agent that can work in a repository. You can set it up yourself from the public template, or iCode sets it up with you, runs the starter interview and walks your owner through the decision queue.",
  },

  "/images/hq/hero.webp": {
    title: "HQ above the company",
    notes: [
      { x: 50, y: 32, title: "One head office", text: "HQ sits at the top: one place where plans, decisions and progress are kept for every agent." },
      { x: 22, y: 46, title: "Every part of the company", text: "The floors are the kinds of work HQ can serve: sales and marketing, software delivery, operations, finance, people and customer support." },
      { x: 80, y: 50, title: "Connected, not merged", text: "Each floor has its own line back to HQ. Work stays in its area, while the rules and the decision queue are shared." },
      { x: 90, y: 95.6, title: "What it holds", text: "The line along the bottom names what HQ keeps: plans, decisions, progress, reviews and check-ins." },
    ],
    howItWorks:
      "The picture at the top of the template shows the idea: one head office repository above the parts of a company it serves. Agents in any area follow the same rules and report to the same place. You turn on only the modules that suit your work.",
    useItInYourBusiness:
      "The problem: AI agents tend to appear one team at a time, each with its own habits and no shared record. HQ gives them one set of rules and one place to report, so the owner sees the whole company's agent work. You need to decide which areas start first and who approves their work. iCode helps you choose the first modules, writes the company rules with you and sets up the repository.",
  },

  "/images/eip/pr-review-full.webp": {
    title: "EIP's review on a pull request",
    notes: [
      { x: 60, y: 1.5, title: "A real pull request", text: "EIP posts its review as a comment on the pull request itself. This one is pull request 67 in the public Icode Workshop repository." },
      { x: 20, y: 9.8, title: "Risk label", text: "The label at the top sums up the review in one word, here low, so a reviewer sees the risk before reading on." },
      { x: 22, y: 42.6, title: "Risk score", text: "The dimension scores combine into one risk tier and a score out of 100. This change scores 25, which puts it in the low tier." },
      { x: 60, y: 45.6, title: "Fourteen dimensions", text: "The table scores the change on 14 dimensions, from files touched and complexity to test impact and blast radius. Each row has a score from 0 to 1, a level and a one-line reason." },
      { x: 82, y: 81.5, title: "One critical row", text: "HotspotChurn is critical: the change touches README.md, which has had 15 commits in 90 days. A single high row is shown plainly, even when the overall tier stays low." },
      { x: 20, y: 86.7, title: "Findings", text: "Below the table, EIP lists its findings with a severity and a suggestion. Here there are two, both for information: a setting left empty, and the busy file to review with care." },
    ],
    howItWorks:
      "This is EIP's advisory review on a real public pull request. On each pull request, a GitHub Actions workflow runs EIP on the diff. Repeatable checks score each dimension the same way every time, the scores combine into a risk tier, and the result is posted as this comment, with the findings and the report kept as files from the run. The review advises; the team's written policy decides what blocks a merge, and a person decides the change.",
    useItInYourBusiness:
      "The problem: reviewers spend their time spotting the same risks by hand, and busy or risky changes look the same as small ones until someone reads them. EIP gives each pull request the same first pass, so people start from a clear picture of where to look. You need your code in GitHub with pull requests and GitHub Actions, and a team willing to agree a written merge policy. iCode sets EIP up on your repositories, tunes the dimensions and the policy with your team, and hands it over so your team runs it.",
  },
};
