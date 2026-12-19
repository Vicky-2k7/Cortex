# Cortex

**Transform curiosity into mastery.**

A beginner may know how to search for a city without knowing why the browser needs a server. Cortex follows familiar actions through the systems that make them possible. It pairs each change on screen with an explanation of the decision, data or physical component behind it.

## Project scope and development

The project explains computing concepts through authored lessons, adjustable examples and simulated events. The curriculum TSV files track editorial coverage. A simulated result illustrates the assumptions of a lesson and should not be used as a hardware benchmark.

AI-assisted development included the browser interface and custom JavaScript projection engine. The engine in `dist/engine.js` translates scene geometry into screen coordinates. It is separate from the algorithms and systems concepts taught in the lessons.

## Two ways to study

The **learning roadmap** sequences 227 guided lessons across 14 stages. It shows prerequisites, completed lessons, the current position and the next recommendation. The **encyclopedia** looks up a term, abbreviation or phrase across the same lessons. Choosing either route opens the same lesson and completion record.

| Stages | Subject areas |
|---|---|
| 1–3 | Computer fundamentals, hardware and operating systems |
| 4–6 | Developer tools, programming and software development |
| 7–9 | Networking, applications and databases |
| 10–12 | Cloud infrastructure, artificial intelligence and generative AI |
| 13–14 | Cybersecurity and connected or emerging technology |

## Inside a lesson

- **Visualize.** Inspect a processor and its cache, follow a packet, or watch a shop search travel from a browser to a server and back. Spatial models retain orbit, zoom and assembly controls. Screen transitions and moving signals are conceptual illustrations.
- **Understand.** Start with a familiar question. Review prerequisites in place, follow the mechanism, and consider where a different technology would work better.
- **Interact.** Change bandwidth, disconnect a plant sensor from the network, test a weather service failure or train a small classifier on pixel drawings. Optional checks and voice passages share lesson context. Transcripts remain available when device speech fails.

The terminal reference covers 315 examples. The practice environment interprets selected commands in memory. It cannot execute arbitrary shell commands on a learner's computer. The Python demonstrations use fixed examples inspected by CPython. The AI exercises use small numerical models. Optional generative tutoring requires a compatible model.

## System architecture

```mermaid
flowchart TD
  A[Authored curriculum] --> R[Learning roadmap]
  A --> E[Technology encyclopedia]
  R --> L[Unified lesson]
  E --> L
  L --> V[Visualize]
  L --> U[Understand]
  L --> I[Interact]
  V --> M[Models and simulations]
  I --> M
  I --> P[Device progress and speech]
  U --> K[Prerequisites and comparisons]
```

| Technology | Responsibility |
|---|---|
| JavaScript | Lesson state, search, browser interactions, canvas rendering, simulations and the optional local adapter |
| Python | Curriculum validation, relationship indexing, CPython disassembly and audit generation |
| SQL | In-memory SQLite integrity checks for prerequisite order, stage coverage and repeated source passages |
| C | Unsigned eight-bit conversion and carry examples used in the byte exercise |
| Shell | Repeatable build and verification pipeline |
| HTML and CSS | Accessible structure, responsive layout, technical diagrams and transitions |

## Repository guide

- **dist** contains the static application and generated teaching data.
- **curriculum** contains the builders, dependency checks and audit register.
- **tests** contains verification scripts for Node, Python and the C examples.
- **ARCHITECTURE.md** describes the runtime and build boundaries.
- **dist/CORTEX_REPORT.md** records release coverage, limitations and remaining work.

## Quality and status

The verification pipeline uses Node 24, CPython 3.12 with SQLite, a C11 compiler and a POSIX shell. Tests check lesson reachability, prerequisite order, navigation, arithmetic, terminal behaviour, sample outputs and narration state. Browser checks complement these tests. Human comprehension remains a separate question.

Of 571 catalogue entries, 344 are planned. The roadmap counts only the 227 available lessons. The next priorities are authoring missing lessons, reviewing terminology with beginners and verifying audio across devices. Progress is stored per browser. Historical audit files describe earlier snapshots.

## Licensing

No project license is declared. Third-party tools and documentation retain their respective terms.

## Experiments and coverage

Nineteen adjustable models cover memory, processors, attention, transfer time, package constraints, operating systems, graphics, machine learning, search and database access. The RAM lab separates bandwidth from first-data delay. Tech Playground connects 38 guided exercises to lessons, including paper traces that require no installed services.

The curriculum review in curriculum/Review.md explains how to interpret the detailed coverage tables. A successful route check leaves editorial and learner review open.

Threads follows a browser launch in 13 steps and compares scheduling on one core, two cores and shared hardware slots. Terminal follows a practice folder command through the shell and filesystem. The simulation changes only lesson state. The teaching guides in dist/before.js introduce the adjustable models. The current complaint register and test boundaries are in curriculum/Complaints.md.
