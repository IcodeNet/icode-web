/**
 * The sample audit report on /ai-assurance/sample-report/ and in its PDF.
 *
 * ALL the report text lives in this one file. To publish a new version:
 *   1. edit the text below (inline `code` is written between backticks);
 *   2. run `npm run build && npm run build:pdf` to rebuild the PDF;
 *   3. commit this file and public/downloads/icode-sample-audit-software-factory.pdf.
 *
 * Source: IcodeNet/icode-hq, plans/factory-sample-audit.md. The owner-only
 * "Internal notes" section of that file is never published.
 */

export const PDF_PATH = "/downloads/icode-sample-audit-software-factory.pdf";
export const REPO_URL = "https://github.com/IcodeNet/ai-software-factory";

export interface Finding {
  n: number;
  title: string;
  detail: string;
  severity: string;
  priority: "High" | "Medium" | "Low";
  action: string;
}

export const report = {
  title: "Sample audit: the AI Software Factory",
  description:
    "A sample AI Engineering Assurance Audit: iCode's own open-source AI Software Factory, audited the way we would audit yours, weaknesses included.",
  date: "21 December 2026",
  dateIso: "2026-12-21",
  commit: "a2af57b",
  commitUrl: `${REPO_URL}/commit/a2af57b0b2cdd9dab7010900e43bdccbfc84a971`,
  selfAudit:
    "This is a self-audit of iCode's own open-source project. We wrote both the Factory and the tool that audited it, so it is not an independent audit. The raw evidence lets you check every figure yourself.",
  intro:
    "An example of the audit iCode.net Limited offers, run on our own code. We audited the AI Software Factory in the same way we would audit yours, and we report what we found, weaknesses included.",

  // Section 1: what was audited (term, text).
  audited: [
    ["Project", "iCode's AI Software Factory. A ticket, a defect or a signal comes in, and a verified pull request (a proposed code change waiting for review) or a reviewed action goes out. It is a Node 22 and TypeScript service under the MIT licence (a permissive open-source licence)."],
    ["Version audited", "The `main` branch at commit `a2af57b`, 21 December 2026."],
    ["Size", "915 files: 333 TypeScript source files (32,464 lines), 247 test files (32,913 lines), 37 shared test helper files and 221 Markdown documents."],
    ["Age", "The project's history starts on 1 December 2026, so it is three weeks old and has 115 commits. Several figures below (for example 90 days of change) therefore cover its whole life."],
    ["Tool", "iCode's Engineering Intelligence Platform (EIP) 1.10.0, rules only: no AI model was used."],
    ["Who audited", "iCode. We wrote the Factory and we wrote EIP, so this is a self-audit, not an independent one."],
  ] as [string, string][],

  // Section 3: findings, in our order of priority.
  findingsIntro:
    "The Factory is in good shape on the basics we can measure, and weaker on how changes are controlled. The findings are in our order of priority.",
  findings: [
    {
      n: 1,
      title: "No enforced review or merge controls on `main`.",
      detail:
        "GitHub reports that `main` has no branch protection and no ruleset (rules that GitHub enforces on a branch). In the last 20 merged pull requests, one GitHub account opened and merged all 20. Each had at least one review, but every review was a comment, never a formal approval; 8 also had comments from an AI review service (CodeRabbit). The project's EIP check ran on pull requests, but nothing forces a change through it. From outside we cannot tell who or what reviewed each change.",
      severity: "Not an EIP finding (read from GitHub)",
      priority: "High",
      action:
        "Turn on branch protection for `main`: require a pull request, require the build and EIP checks to pass, and require an approval. Give people and AI reviewers separate accounts, so the record shows who reviewed what. For the sandbox, key and settings code, add a human-only approval.",
    },
    {
      n: 2,
      title: "Two of the last 20 changes were large and rated High risk.",
      detail:
        "Of the 20 changes, 13 were Low, 5 Medium and 2 High. The High ones were `450973e` (#74, 21 files, 2,184 diff lines, score 86 of 100) and `f5936a5` (#90, 17 files, 1,586 diff lines, score 87). Both carried tests, and both were reviewed in comments, but large changes are the hardest to review properly.",
      severity: "Minor and Info findings (risk tier High)",
      priority: "Medium",
      action:
        "Keep changes under about 500 diff lines where possible, and split a large change into steps that can be reviewed one by one. Ask for a second reviewer on any change EIP rates High.",
    },
    {
      n: 3,
      title: "Some functions are too complex.",
      detail:
        "EIP counts 59 functions over its limits (15 on each score). The worst are `loadConfig` in `src/config/env.ts` (cyclomatic 51, cognitive 49), `runAeepPrRepair` in `src/gateway/aeep-pr-repair.ts` (cyclomatic 33, cognitive 66), `summariseMetrics` in `src/metrics/summary.ts` (cyclomatic 40), `parseMarkdown` in `ui/src/markdown.ts` (cyclomatic 34, cognitive 49) and `validate` in `src/templates/validate.ts` (cognitive 51, nesting depth 8). We read `loadConfig`: it is a long list of one-line settings checks, which scores high but is easy to read line by line. The `runAeepPrRepair` function, which repairs pull requests automatically, is the one we would split first. The files are well tested (for example 716 lines of tests for `env.ts` and 899 for `aeep-pr-repair.ts`).",
      severity: "Minor",
      priority: "Medium",
      action:
        "Split `runAeepPrRepair` into one function per step, and keep the tests in step. Group the `loadConfig` checks by topic so a new setting does not add to one long function.",
    },
    {
      n: 4,
      title: "No `SECURITY.md`.",
      detail:
        "This is the file that tells a finder of a weakness where to report it privately. GitHub's private vulnerability reporting is also off. A public project with a gateway that handles access tokens should have a reporting route.",
      severity: "Fail (file check)",
      priority: "Medium",
      action:
        "Add a short `SECURITY.md` with a contact and what to expect, and switch on private vulnerability reporting.",
    },
    {
      n: 5,
      title: "No automated watch on dependencies or leaked secrets.",
      detail:
        "The project has a `renovate.json` (a dependency update tool) with `\"enabled\": false`. GitHub's own secret scanning and Dependabot security updates show as disabled. EIP does not check dependencies, so we did not review them (see what this audit does not show).",
      severity: "Not an EIP finding (read from GitHub and the repository)",
      priority: "Medium",
      action:
        "Switch on dependency update and security alerts, and GitHub secret scanning with push protection (which stops a push that contains a secret).",
    },
    {
      n: 6,
      title: "No `CODEOWNERS` file.",
      detail:
        "`CODEOWNERS` is the GitHub file that names who must review changes to which folders. The project contains code that reads such files (`src/owner/codeowners.ts`) but has none of its own. With finding 1 fixed, this is how sensitive folders get their named reviewer automatically.",
      severity: "Fail (file check)",
      priority: "Medium",
      action:
        "Add a `CODEOWNERS` file, at least for the gateway, the AEEP (iCode's autonomous engineering execution platform) pull-request repair code, the settings and secrets code, and `.github/`.",
    },
    {
      n: 7,
      title: "One file changes much more than the rest.",
      detail:
        "`src/ledger/job-ledger.ts` (834 lines, the record of jobs the factory runs) had 19 commits. The next most-changed source files had 13 (`src/config/env.ts`, `src/cli/settings-meta.ts`) and 12 (`src/gateway/index.ts`). All counts are over the project's three weeks of life, so this mostly shows where the work has been, not a decline.",
      severity: "Info (hotspot)",
      priority: "Low",
      action:
        "Watch it. If it keeps changing, split it by job type and ask for a second reviewer on changes to it.",
    },
    {
      n: 8,
      title: "Test files with deliberately fake credentials trip the secret scan.",
      detail:
        "EIP flagged 3 lines in test files: a fake private-key header (`src/gateway/review.test.ts`, lines 39 and 100, rated Blocker) and a fake web token (`src/events/otel-mapping.test.ts`, line 131, rated Minor). We read each one. They are made-up test values, not real credentials, so they are false positives. But they will keep tripping scanners, and one of the two files is not on the project's own list of test files that hold fake secrets.",
      severity: "Blocker (2) and Minor (1), all false positives",
      priority: "Low",
      action:
        "Build the fake values in the test from pieces at run time, so no scanner sees a whole key, or list the two files in the `secretScan.excludePaths` setting of EIP.",
    },
  ] as Finding[],

  strengthsIntro: "What is already strong.",
  strengths: [
    "Tests keep pace with code. There are 247 test files for 333 source files, and about as many lines of tests as of source (32,913 and 32,464). Of the last 20 changes, 17 changed source code, and all 17 also changed a test file. EIP's test expectation found nothing in any of the 21 runs. Of the other three changes, two only changed documents and one only changed tests.",
    "No real secrets. EIP checked 903 files for 13 kinds of credential (cloud, GitHub, AI-provider keys and others). The only matches are the three fake test values in finding 8.",
    "None of our six risky code patterns appears in the source, in the whole repository or in any of the last 20 changes. The code starts subprocesses with an argument list (`execFile`, `spawn`), not through the shell. The rules match one line at a time, so a pattern split over several lines could slip past them.",
    "Safe build setup. All third-party GitHub Actions (ready-made steps in the build pipeline) are pinned to an exact commit. The build checks types, style rules, the build itself, the tests, an offline end-to-end sample and a replay of five invented tickets that fails if an outcome changes.",
    "The project runs EIP on its own pull requests, from a pinned release, and fails the check on a Blocker finding. The last 20 runs of that workflow on pull requests all passed.",
    "Housekeeping is clean. No file over 1 MB, no leftover TO-DO or FIXME markers (EIP's comfort level is 10), a licence and a README, and 221 Markdown documents. EIP's repository health score is 88 of 100; the 12 missing points are findings 4 and 6.",
  ],

  limitsIntro: "What this does not show.",
  limits: [
    "No AI review. EIP's optional AI reviewer was off (there was no model key). Every finding comes from fixed rules, so the same run gives the same result.",
    "No dependency or licence scan. EIP does not scan the third-party packages the project uses for known weaknesses or licence terms. We did not run one. It can import the results of a scanner that does.",
    "No runtime testing. Nothing was run or attacked. We did not start the Factory, try its sandbox or its access tokens, or test whether any control can be bypassed. This is not a penetration test.",
    "No delivery figures. The weekly health report's delivery part (review times, pipeline pass rate, flaky tests) needs GitHub's build system, and we ran only its offline file checks.",
    "Complexity is listed in part. EIP reports the 5 worst functions in detail and counted 59 over its limits in total.",
    "Findings 1 and 5 do not come from EIP. We read them from GitHub's settings, so they depend on what GitHub showed us on 21 December 2026 and what our account may see.",
    "Young project. With three weeks of history, the churn figures say little about long-term stability.",
    "We are not independent. We built both the tool and the code. A buyer's audit has no such conflict.",
  ],

  // How this audit was made.
  methodIntro:
    "A business buying this audit wants three things: to know who answers for which code, to know whether risky code is kept in check, and to know which parts are likely to break when changed. We checked those by running EIP three ways.",
  method: [
    "The whole repository at once. EIP is built to review one pull request at a time, so to audit everything we showed it the whole repository as if it were a single, very large pull request.",
    "Each of the last 20 changes merged to `main` (20 and 21 December 2026), each reviewed as if it were a fresh pull request. This shows how the team really works, change by change.",
    "EIP's repository file checks: pass or fail checks for the basics, such as licence, security policy, code ownership, tests, pinned build steps and leftover to-do notes.",
  ],
  methodOutro:
    "On top of EIP's standard rules we used a short audit policy: a file of house rules, listed in full in the evidence. It asks for a test change with each source change, and it flags six risky code patterns: running text as code, loading code by a computed name, empty error handlers, subprocesses run through the shell, and switching off checks of TLS certificates. We did not use the Factory's own EIP policy, so the result does not depend on the project's own settings. Every finding comes from fixed rules, with no AI model, so the same run gives the same result.",
  glossary: [
    ["Cyclomatic complexity", "counts the separate paths through a function."],
    ["Cognitive complexity", "scores how hard the function is for a person to follow. EIP flags a function above 15 on either score."],
    ["Hotspot", "a file that changes often. Frequent change is where mistakes creep in."],
    ["Risk tier", "Low, Medium or High, with a score out of 100: EIP's summary of how risky one change is to review, from its size, complexity and what it touches."],
    ["Priority", "our own view of what to do first. It is not an EIP rating."],
  ] as [string, string][],
  repoNote: "The audited project is public, so you can check everything we say about it:",
} as const;
