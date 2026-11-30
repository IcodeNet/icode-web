---
title: Evaluating coding agents on your own code
description: Why a week of trials on your repositories tells you more than any leaderboard, and how to run one.
date: 2026-11-30
---

Public benchmarks rank coding agents on public code. Your code has its own conventions, test habits and legacy corners, and an agent that tops a leaderboard can still struggle with them. The only ranking that matters is the one on your repositories.

## Run the same tickets through every agent

Pick ten to twenty closed tickets that cover the work your team does: a bug fix, a small feature, a refactor, a test-only change. Give each agent the same ticket text, the same repository state and the same rules file. Claude Code, Codex, Copilot, Cursor, Antigravity and the other agents we use can all be run this way.

## Score what reviewers care about

For each attempt, record whether the tests pass, how many review comments a senior engineer leaves, and how long the review takes. Pass rates alone flatter agents that write code a person would never merge. Review effort is the number that predicts cost.

## Keep the harness

The trial is worth more as a harness than as a report. Keep the tickets, the scoring script and the results in a repository, and run them again when a model or a rules file changes. A change that lowers the score is a regression, the same as any other.

## What teams usually find

No single agent wins every kind of ticket. Most teams settle on one primary agent, a shared rules file and a short list of tasks that still need a person from the start. Writing those decisions down is the real output of the trial.
