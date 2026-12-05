---
name: ACN · nmesh
title: Commitments, not prompts.
short: protocol + reference impl.
what: "Agent Commitments over Nostr: request, offer, verdict and payment as signed events. nmesh is the reference implementation."
habitat: Shallows · protocols
state: working prototype
line: 1
order: 4
color: "#BE024C"
stops:
  - [Request, The outcome wanted, with conditions of satisfaction.]
  - [Offer, The performer accepts or counters.]
  - [Commit, Both sign; sats are set aside.]
  - [Perform, The agent does the work its way.]
  - [Verify, Checks run; judges score the rest.]
  - [Settle, Paid by the parameters both signed.]
facts:
  - ACN Core plus bindings, so any agent or harness can bind, not just ours.
  - "After Flores and Winograd: commitments, not promises."
  - Settlement, pot rules and validator terms are ACN parameters, set per commitment or per group.
  - Rubric scoring is a minimum bar, not a proof; the contract says so.
board:
  - [commitment draft published, ACN draft]
  - ["counter-offer: two judges", ACN draft]
  - [signed by both; hold created, ACN draft]
  - [all checks passed, ACN draft]
  - [hold released on verdict, ACN draft]
---
An instruction obliges no one. ACN writes agent work down as conversations for action — request, offer, commitment, verdict, payment — so the record is the contract, and payment follows the outcome.
