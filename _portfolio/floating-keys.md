---
title: "Floating Keys"
excerpt: "An AI co-founder and back office: hand it real work, walk away, and come back to a verifiable result or a decision only you can make."
image: "/images/portfolio/floating-keys/chat.png"
collection: portfolio
tags: [AI, Agents, Infrastructure, Rust]
rank: 1
date: 2026-12-04
---

Most AI tools answer a question and then forget it. Floating Keys is built to carry work forward: you give it a goal, it plans, runs agents on your own machines or in the cloud, and returns either a finished result with evidence or one clear decision that needs you.

The long-term direction is an adaptable, multiplayer **AI co-founder and back office**. It learns your projects, tools, collaborators and budgets, then treats all of them as resources it can allocate. The current build (v2) is a clean-slate, Postgres-first rewrite of an earlier prototype called OpenSaddle.

<img src='/images/portfolio/floating-keys/chat.png' width='100%' align='center' alt='Floating Keys chat answering from project memory with a cited source file'>

*A project chat answers from project memory and cites the file it used.*

---

## Hand Off Coding Work

From the Code view you pick a machine and a folder, then choose a coding agent (Claude Code, Codex, or whichever agents are installed on that machine). The run happens in an isolated worktree, and you review the result turn by turn before accepting it.

<img src='/images/portfolio/floating-keys/coding-agents.png' width='100%' align='center' alt='Choosing a coding agent for a project on a specific Mac'>

<img src='/images/portfolio/floating-keys/review.png' width='100%' align='center' alt='Review workspace showing changed files with per-file approve and reject'>

*The review workspace: per-file approve or reject, then accept or return the round with feedback.*

---

## On Your Phone

The iOS app covers chat, projects, code, an inbox for push notifications, and a Security Center that lists active agents and connected clients and has a one-tap **Stop all agents** button.

<p align='center'><img src='/images/portfolio/floating-keys/02-chat-home.jpg' width='45%' alt='Floating Keys iOS chat home'> <img src='/images/portfolio/floating-keys/07-security-center.jpg' width='45%' alt='Floating Keys iOS Security Center'></p>

---

## Architecture

* **Control plane (`api/`)**: Python, FastAPI and psycopg3. It is the single authority for auth, spaces, threads, runs, memory, policy and streaming.
* **Database**: PostgreSQL 16. It holds relational state, a leased job queue (`FOR UPDATE SKIP LOCKED`), append-only receipts and full-text search.
* **Device daemon (`daemon/`)**: Rust. `fkd` is a low-memory headless worker that connects outbound, claims leased jobs and runs coding tasks in isolated git worktrees. `fk` is the companion CLI.
* **Web (`web/`)**: a thin React and TypeScript shell that renders backend state through swappable "lenses."
* **Clients**: iOS, phone and cockpit interfaces, plus chatbot lenses that present the same live workspace in the style of ChatGPT, Claude, Grok or Gemini.

---

## Design Principles

The system is built on nine primitives: **Space, Thread, Agent, Run, Scope & Label, Resource, Data, Receipt, and Extension**.

* **Receipts, not claims**: every meaningful state change writes an immutable receipt, so "done" always comes with evidence.
* **Scoped execution**: each run gets a server-issued scope (user ∩ agent ∩ task ∩ policy). Sensitivity labels keep local-only data from ever reaching a remote model.
* **Watcher approval**: the daemon asks a Watcher for a decision before acting. An expired lease becomes `unknown_effect` and is reconciled rather than silently retried.
* **Resources as first-class inputs**: compute, AI subscriptions such as Claude Code and Codex, external services and spend caps are tracked and budgeted.
* **Cheap to run**: it runs locally for $0 or on a single small VPS with Docker Compose.
