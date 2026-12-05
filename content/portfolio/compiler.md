---
name: Invariant compiler
title: Architecture that checks itself.
short: prose → constraints
what: Turns prose architecture invariants into executable constraints. C++ first; works with any coding agent.
habitat: Shore · tools
state: reference implementation
line: 3
order: 3
color: "#D9950C"
text: dark
stops:
  - [Prose, Invariants written the way architects write them.]
  - [Compile, Turned into executable constraints.]
  - [Check, "Run continuously, in CI and in production."]
  - [Issue, A violation becomes an issue.]
  - [Fix, An agent proposes the fix; it folds back into CI.]
facts:
  - Same lineage as CMake and CTest.
  - Works with any coding agent, not one vendor.
  - C++ first; the relay is the first use case.
  - "Planned: coordination over a Nostr-based git network, tipped with zaps by the people who use it."
board:
  - [invariant suite passed, —]
  - [drift detected in relay config, —]
  - [issue opened for an agent, kind 1621]
  - [fix merged; invariant green, —]
---
Architecture written in prose drifts the day it is written. The compiler turns invariants into checks that run in CI, so drift shows up as a failing test instead of a surprise.
