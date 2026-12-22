/**
 * The sample audit report on /ai-assurance/sample-report/ and in its PDF.
 *
 * ALL the report text lives in this one file. To publish a new version:
 *   1. edit the text below (inline `code` is written between backticks);
 *   2. run `npm run build && npm run build:pdf` to rebuild the PDF;
 *   3. commit this file and public/downloads/icode-sample-audit-software-factory.pdf.
 *
 * Source: the reviewed source report of this audit (figures from commit
 * 36c55e5 of the audited repository). Only what is written below is
 * published. Do not promise readers material that is not public.
 */

export const PDF_PATH = "/downloads/icode-sample-audit-software-factory.pdf";
export const REPO_URL = "https://github.com/IcodeNet/ai-software-factory";

/** One problem the first run found, and what was done about it. */
export interface Fixed {
  title: string;
  detail: string;
  foundBy: string;
  done: string;
  checked: string;
}

/** One problem that is still open. */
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
    "A before-and-after sample AI Engineering Assurance Audit of iCode's own open-source AI Software Factory: audited, fixed, audited again.",
  date: "21 December 2026",
  dateIso: "2026-12-21",
  commit: "36c55e5",
  commitUrl: `${REPO_URL}/commit/36c55e556a53bbaa31b885f3725cec776527fdd7`,
  commitBefore: "a2af57b",
  commitBeforeUrl: `${REPO_URL}/commit/a2af57b0b2cdd9dab7010900e43bdccbfc84a971`,
  selfAudit:
    "This is a self-audit of iCode's own open-source project. We wrote both the Factory and the tool that audited it, so it is not an independent audit. The project is public, so you can check the figures about it yourself.",
  intro:
    "An example of the audit iCode.net Limited offers, run on our own code, with a before and after. We audited the AI Software Factory the way we would audit yours. The first run found problems, we fixed the cheap ones the same day, and we ran the audit again. This report says what we found, what we fixed, and what is still open.",

  // What was audited (term, text).
  audited: [
    ["Project", "iCode's AI Software Factory. A ticket, a defect or a signal comes in, and a verified pull request (a proposed code change waiting for review) or a reviewed action goes out. It is a Node 22 and TypeScript service under the MIT licence (a permissive open-source licence)."],
    ["First run (\"before\")", "The `main` branch at commit `a2af57b` (a commit is one saved change, named by a code), 21 December 2026."],
    ["Second run (\"after\")", "The `main` branch at commit `36c55e5`, later the same day, after the fixes above. All figures in the open findings, strengths and results are from this run unless a sentence says \"before\"."],
    ["Size at the second run", "917 files: 333 TypeScript source files (32,464 lines), 247 test files (32,913 lines), 37 shared test helper files and 222 Markdown documents."],
    ["Age", "The project's history starts on 1 December 2026 and has 118 commits. Several figures below (for example 90 days of change) therefore cover its whole life."],
    ["Tool", "iCode's Engineering Intelligence Platform (EIP) 1.10.0, rules only: no AI model was used."],
    ["Who audited", "iCode. We wrote the Factory and we wrote EIP, so this is a self-audit, not an independent one."],
  ] as [string, string][],

  // Found, then fixed.
  fixedIntro:
    "The first run found the problems below. The \"Found by\" column says which tool or check found each one: two came from EIP's file checks, one from reading a settings file, and three from GitHub's settings or alerts, which EIP does not read. The owner of the repository fixed them the same afternoon, and we ran the audit again on the result.",
  fixed: [
    {
      title: "No rules on `main`.",
      detail: "GitHub reported no branch protection and no ruleset (rules GitHub enforces on a branch).",
      foundBy: "GitHub settings (read with `gh api`, GitHub's command-line tool)",
      done: "An active ruleset, \"main: pull requests with passing checks\": changes go through a pull request, the `build-and-test`, `bicep` and `container` checks must pass, force-pushes and deletion are blocked, and no one is on the bypass list. It requires 0 approvals (see open finding 1).",
      checked: "Read the ruleset back from GitHub.",
    },
    {
      title: "No `SECURITY.md`, and private vulnerability reporting off.",
      detail: "`SECURITY.md` is a file that tells a finder of a weakness where to report it privately.",
      foundBy: "EIP file checks; GitHub settings for private reporting",
      done: "`SECURITY.md` added in pull request #99, with a private route and a five-working-day reply promise. Private vulnerability reporting switched on.",
      checked: "EIP's file check now passes, and GitHub reports private reporting as enabled.",
    },
    {
      title: "No `CODEOWNERS`.",
      detail: "`CODEOWNERS` is the GitHub file that names who must review changes to which folders.",
      foundBy: "EIP file checks",
      done: "`.github/CODEOWNERS` added in pull request #99, with a line each for the gateway (the service that receives tickets), the adapters, `.github/` and `SECURITY.md`. Every line names the same account (see open finding 1).",
      checked: "EIP's file check now passes.",
    },
    {
      title: "Dependency updates switched off.",
      detail: "`renovate.json`, the setting file of Renovate (a tool that proposes dependency updates), said `\"enabled\": false`.",
      foundBy: "Reading `renovate.json`",
      done: "Renovate switched on in pull request #99, weekly, with GitHub Actions steps pinned to exact commits.",
      checked: "We read `renovate.json`. We did not check that Renovate has run yet.",
    },
    {
      title: "GitHub's secret scanning, push protection and Dependabot security updates off.",
      detail: "Push protection stops a push that contains a secret.",
      foundBy: "GitHub settings (`gh api`)",
      done: "All three switched on, with Dependabot alerts.",
      checked: "Read the security settings back from GitHub.",
    },
    {
      title: "Three known weaknesses in dependencies, which EIP could not see.",
      detail: "EIP does not scan dependencies. Once GitHub's Dependabot alerts were switched on, three appeared: one critical (in `vite`, the tool that builds the web pages) and one high and one medium (both in `dompurify`, a library that removes unsafe content from web pages before they are shown).",
      foundBy: "GitHub Dependabot alerts (not EIP)",
      done: "Pull request #100 upgraded `dompurify` from 3.4.17 to 3.5.2, and #101 upgraded `vite` from 8.3.5 to 8.4.5.",
      checked: "GitHub's alert list: 0 open, 3 fixed, all on 21 December 2026.",
    },
  ] as Fixed[],
  fixedOutro:
    "EIP's own repository health score went from 88 to 100 of 100. The first run's Documentation score of 50 was the missing `SECURITY.md` and `CODEOWNERS`.",

  // Still open, in our order of priority.
  findingsIntro:
    "The findings are in our order of priority. EIP's numbers are from the second run, at commit `36c55e5`.",
  findings: [
    {
      n: 1,
      title: "One account still opens, reviews and merges.",
      detail:
        "The new ruleset forces a pull request and passing checks, but it requires 0 approvals and does not require a code owner's review, and the new `CODEOWNERS` file names the same single account (`@IcodeNet`) on every line. In the 20 pull requests of the second run, `IcodeNet` merged all 20 and opened 18; the other 2 (#100 and #101) were opened by Dependabot, GitHub's dependency bot. Every review is a comment, never a formal approval. An AI review service (CodeRabbit) left a summary comment on all 20 and a formal review on 8. The iCode team works through this one company account: each change is reviewed in a separate agent session before it is merged, and the checks must pass. That is not visible in GitHub's record, which is the point of this finding: from outside you cannot tell who or what reviewed each change.",
      severity: "Not an EIP finding (read from GitHub)",
      priority: "Medium",
      action:
        "When a second person or a separate reviewer account exists, require one approval and a code owner's review for the gateway, adapters, settings and `.github/`. Until then, give AI reviewers their own accounts so the record shows who reviewed what.",
    },
    {
      n: 2,
      title: "Some changes are large.",
      detail:
        "Of the last 20 changes, 15 were rated Low, 4 Medium and 1 High. The High one was pull request #90 (17 files, 1,586 diff lines by EIP's count, score 87 of 100). The Medium ones were #81, #83, #85 and #92 (scores 64 to 72). The first run's 20 had 2 High (#74 and #90) and 5 Medium. Every one of these changed tests too, but large changes are the hardest to review properly.",
      severity: "Minor and Info findings (risk tier High and Medium)",
      priority: "Medium",
      action:
        "Keep changes small where possible, and split a large change into steps that can be reviewed one by one. Ask for a second reviewer on any change EIP rates High.",
    },
    {
      n: 3,
      title: "Some functions are too complex.",
      detail:
        "EIP counts 59 functions over its limits (15 on each score); this is the same as the first run. The worst are `loadConfig` in `src/config/env.ts` (cyclomatic 51, cognitive 49), `runAeepPrRepair` in `src/gateway/aeep-pr-repair.ts` (cyclomatic 33, cognitive 66), `summariseMetrics` in `src/metrics/summary.ts` (cyclomatic 40), `parseMarkdown` in `ui/src/markdown.ts` (cyclomatic 34, cognitive 49) and `validate` in `src/templates/validate.ts` (cognitive 51, nesting depth 8). We read `loadConfig`: it is a long list of one-line settings checks, which scores high but is easy to read line by line. The `runAeepPrRepair` function, which repairs pull requests automatically (AEEP is iCode's autonomous engineering execution platform), is the one we would split first. The files are well tested (for example 716 lines of tests for `env.ts` and 899 for `aeep-pr-repair.ts`).",
      severity: "Minor",
      priority: "Medium",
      action:
        "Split `runAeepPrRepair` into one function per step, and keep the tests in step. Group the `loadConfig` checks by topic so a new setting does not add to one long function.",
    },
    {
      n: 4,
      title: "Test files with deliberately fake credentials trip the secret scan.",
      detail:
        "EIP flagged 3 lines in test files, as in the first run: a fake private-key header (in `src/gateway/review.test.ts`, 2 lines, rated Blocker) and a fake web token (in `src/events/otel-mapping.test.ts`, 1 line, rated Minor). We read each one. They are made-up test values, not real credentials, so they are false positives. But they will keep tripping scanners, including the GitHub scanning that is now on, and only one of the two files is on the project's own list of files that hold fake secrets, a list read only by its commit check, not by EIP or GitHub.",
      severity: "Blocker (2) and Minor (1), all false positives",
      priority: "Low",
      action:
        "Build the fake values in the test from pieces at run time, so no scanner sees a whole key, or list the two files in the `secretScan.excludePaths` setting of EIP. Since this report: done on 21 December 2026 in pull request #102 of the Factory's repository, which builds both fake values from pieces. The scanners' patterns no longer match a whole key in either file from that change onwards; an audit of commit `36c55e5` still reports them.",
    },
    {
      n: 5,
      title: "One file changes much more than the rest.",
      detail:
        "`src/ledger/job-ledger.ts` (834 lines, the record of jobs the factory runs) had 19 commits. The next most-changed source files had 13 (`src/config/env.ts`, `src/cli/settings-meta.ts`) and 12 (`src/gateway/index.ts`). All counts are over the project's three weeks of life, so this mostly shows where the work has been, not a decline.",
      severity: "Info (hotspot)",
      priority: "Low",
      action:
        "Watch it. If it keeps changing, split it by job type and ask for a second reviewer on changes to it.",
    },
    {
      n: 6,
      title: "Dependencies stay outside EIP's view.",
      detail:
        "The three dependency weaknesses in the fixed list above were found by GitHub, not by EIP. Renovate and Dependabot now watch the dependencies, but nothing in this audit checks their licences or covers weaknesses GitHub does not know of.",
      severity: "Not an EIP finding",
      priority: "Low",
      action:
        "Add a dependency and licence scanner to the build, and feed its results to EIP, which can import them.",
    },
  ] as Finding[],

  strengthsIntro: "What is already strong.",
  strengths: [
    "Tests keep pace with code. There are 247 test files for 333 source files, and about as many lines of tests as of source (32,913 and 32,464). Of the last 20 changes, 14 changed source code, and all 14 also changed a test file. EIP's test expectation found nothing in any of the 21 runs. Of the other six, two upgraded a dependency (#100, #101), one added the security files (#99), two changed only documents (#75, #89) and one only tests (#77).",
    "No real secrets. EIP checked 905 files for 13 kinds of credential (cloud, GitHub, AI-provider keys and others). The only matches are the three fake test values in open finding 4.",
    "None of our six risky code patterns appears in the source, in the whole repository or in any of the last 20 changes. The code starts subprocesses with an argument list (`execFile`, `spawn`), not through the shell. The rules match one line at a time, so a pattern split over several lines could slip past them.",
    "Safe build setup. All third-party GitHub Actions (ready-made steps in the build pipeline) are pinned to an exact commit. The build checks types, style rules, the build itself, the tests, an offline end-to-end sample and a replay of five invented tickets that fails if an outcome changes.",
    "The project runs EIP on its own pull requests, from a pinned release, and fails the check on a Blocker finding. The last 20 runs of that workflow on pull requests all passed.",
    "It fixes what it finds. Every cheap finding of the first run was fixed within hours, and the two dependency upgrades (#100, #101) are rated Low risk by EIP (scores 0 and 0).",
    "Housekeeping is clean. No file over 1 MB, no leftover TO-DO or FIXME markers (EIP's comfort level is 10), a licence and a README, and 222 Markdown documents.",
  ],

  // Results in numbers (row, before, after).
  resultsIntro: "The numbers for both runs, side by side.",
  results: [
    ["Whole repository", "903 files read, 21 findings: 2 Blocker, 14 Minor, 5 Info. Risk tier Medium, score 82.", "905 files read (904 analysed, 1 excluded as a lock file), 21 findings: 2 Blocker, 14 Minor, 5 Info. Risk tier Medium, score 82."],
    ["Last 20 changes", "13 Low, 5 Medium, 2 High. 52 findings (38 Minor, 14 Info).", "15 Low, 4 Medium, 1 High. 39 findings (30 Minor, 9 Info). No Blocker or Major."],
    ["Secret and missing-test findings in the last 20", "None", "None"],
    ["File checks", "Documentation 50, CI 100, Testing 100, Hygiene 100: overall 88 of 100.", "All four 100: overall 100 of 100."],
  ] as [string, string, string][],
  resultsOutro: [
    "The whole-repository figures did not move because none of the fixes touched source code. Of the 21 findings, 3 are the fake test values in open finding 4, 1 is a note about our own run's setup (EIP's incident data path is empty), and the rest are size, complexity and hotspot findings.",
    "The whole-repository run is a method side effect on two counts. EIP's headline reads \"Merge risk: Critical (do not merge)\". EIP gives three reasons: 3 active secret findings, risk tier Medium (score 82 of 100), and 13 active Minor findings. They come from treating 905 files as one change and from the three fake test values. We have set aside its \"too many files\", \"diff too large\" and \"public interface changed\" findings, which describe the method and not the code.",
  ],

  limitsIntro: "What this does not show.",
  limits: [
    "No AI review. EIP's optional AI reviewer was off (there was no model key). Every finding comes from fixed rules, so the same run gives the same result.",
    "No dependency or licence scan. EIP does not scan the third-party packages the project uses for known weaknesses or licence terms, and we did not run another scanner. The fixed list above shows why it matters: the three weaknesses there came from GitHub, not from EIP. We have not checked the project's dependencies for licence terms at all.",
    "No runtime testing. Nothing was run or attacked. We did not start the Factory, try its gateway or its access tokens, or test whether any control can be bypassed. This is not a penetration test.",
    "No delivery figures. The weekly health report's delivery part (review times, pipeline pass rate, flaky tests) needs GitHub's build system, and we ran only its offline file checks.",
    "Complexity is listed in part. EIP reports the 5 worst functions in detail and counted 59 over its limits in total.",
    "Some findings do not come from EIP. The ruleset, review, security-setting and dependency-alert facts were read from GitHub, so they depend on what GitHub showed us on 21 December 2026. We did not check that Renovate has opened its first pull request.",
    "Young project. With three weeks of history, the churn figures say little about long-term stability.",
    "We are not independent. We built both the tool and the code. A buyer's audit has no such conflict.",
  ],

  // How this audit was made.
  methodIntro:
    "A business buying this audit wants three things: to know who answers for which code, to know whether risky code is kept in check, and to know which parts are likely to break when changed. We checked those by running EIP three ways, once on each commit above.",
  method: [
    "The whole repository at once. EIP is built to review one pull request at a time, so to audit everything we showed it the whole repository as if it were a single, very large pull request.",
    "Each of the last 20 changes merged to `main`, each reviewed as if it were a fresh pull request. This shows how the team really works, change by change. For the second run the 20 are pull requests #75 to #101 (20 and 21 December 2026); for the first run they were #72 to #95.",
    "EIP's repository file checks: pass or fail checks for the basics, such as licence, security policy, code ownership, tests, pinned build steps and leftover to-do notes.",
  ],
  methodOutro: [
    "On top of EIP's standard rules we used a short audit policy: a file of house rules. It asks for a test change with each source change, and it flags six risky code patterns: running text as code (`eval`, `new Function`, Node's `vm` module), loading code by a computed name, empty error handlers, subprocesses run through the shell, and switching off checks of TLS certificates (the checks that prove a website is the one it claims to be). It is the policy we use for Python projects, carried over to TypeScript. We did not use the Factory's own EIP policy, so the result does not depend on the project's own settings.",
    "We also read the repository's GitHub settings with GitHub's own interface (`gh api`), because EIP does not look at them.",
  ],
  glossary: [
    ["Cyclomatic complexity", "counts the separate paths through a function."],
    ["Cognitive complexity", "scores how hard the function is for a person to follow."],
    ["Nesting depth", "how many levels of `if` and loop sit inside each other. EIP flags a function above 15 on the first two scores and above 5 on nesting depth."],
    ["Hotspot", "a file that changes often. Frequent change is where mistakes creep in."],
    ["Risk tier", "Low, Medium or High, with a score out of 100: EIP's summary of how risky one change is to review. It weighs size, complexity, what the change touches and how often those files change. It is not size alone: pull request #78 has 2,071 diff lines by EIP's count and is rated Low (46), while smaller changes are rated Medium."],
    ["Diff lines", "the lines added or removed in a change, as EIP counts them. GitHub's count can differ: for pull request #90, EIP counts 1,586 and GitHub shows 1,301 (1,205 added, 96 removed)."],
    ["Severity", "EIP's levels, from highest: Blocker, Major, Minor, Info."],
    ["Priority", "our own view of what to do first. It is not an EIP rating."],
  ] as [string, string][],

  runIntro:
    "We run the same checks on your repositories, inside your own GitHub where possible, with a policy agreed with you. Your source code does not leave your environment, and no AI model is used unless you ask for one. You get a short plain-English report like this one, the raw evidence, and a walk-through of the findings with your technical lead. Findings are ranked, so your team knows what to fix first, and we can run the audit again after the fixes, as here. We can then leave EIP running on every pull request, starting in advisory mode (it comments but never blocks a merge).",

  // Appendix: versions and how to reproduce, summarised.
  reproduceIntro:
    "The audited project is public, so you can repeat the checks yourself. In short:",
  versions: [
    "Tool: EIP Review Host 1.10.0, the `v1.10.0` release of iCode's open-source Engineering Intelligence Platform, as the prebuilt Linux binary. Its published SHA-256 checksum (a fingerprint of the file, which proves the download was not altered) matched. We did not check its signed attestation (a signature that proves who built the file).",
    "Audited project: first run at commit `a2af57b`, second run at commit `36c55e5`. Both were cloned with git; the project's history begins on 1 December 2026, so the clone holds all of it.",
    "Audit policy: the house rules described above. EIP ran with no AI key, no GitHub token and in advisory mode, so it never blocks.",
  ],
  reproduce: [
    "Clone the repository and check out the commit to audit.",
    "Run EIP's Review Host on the whole repository, comparing git's empty tree with the commit.",
    "Check out each of the last 20 merged changes in turn and run the Review Host on each, against its parent commit.",
    "Run EIP's offline repository health report for the file checks.",
    "Read the GitHub settings with `gh api`: the rulesets, private vulnerability reporting, the security and analysis settings, the Dependabot alerts, and the reviews on each of the 20 pull requests.",
    "Count the files and lines of source and tests with git and `wc -l`.",
  ],
  reproduceOutro:
    "Each figure comes from one of three places: an EIP report for the run, a GitHub reading made with `gh api`, or a count from git. The raw EIP output is not published with this report. To see how we would run it on your code, ask us.",
  repoNote: "The audited project is public, so you can check everything we say about it:",
} as const;
