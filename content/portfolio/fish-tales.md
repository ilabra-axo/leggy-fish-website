---
name: Fish Tales
title: Beat the Bosun.
short: application · game
what: "A daily tale game: the Naturalist tells a fish story with one fib in it, the Bosun checks it, and you race the Bosun to catch the fib first. Our stack, played."
habitat: Land · applications
state: "[status]"
line: 6
order: 1
color: "#E9638D"
text: dark
stops:
  - [Tell, The Naturalist tells today’s tale from GBIF species data.]
  - [Fib, One fib is slipped in.]
  - [Race, You race the Bosun to call it out first.]
  - [Verify, The Bosun checks every claim against the record.]
  - [Beat, Catch something the Bosun missed and you win the bounty.]
facts:
  - "Three roles: the Naturalist tells, the Bosun verifies, the player tries to beat the Bosun."
  - "Catching an error the Bosun itself missed is the top prize: an error bounty."
  - Fish are collectible from day one; printed cards and claim codes come later.
  - "Built on the leggy.fish stack as a worked example: keys, groups, zaps, commitments."
board:
  - [Naturalist publishes today’s tale, kind 1]
  - [player calls the fib before the Bosun, kind 1]
  - [Bosun verifies the tale, —]
  - ["error the Bosun missed: bounty paid", "9735"]
  - [fish card collected, —]
  - [Fish Tales players message, kind 9]
---
Every day the Naturalist tells a fish story built on real species data, with one fib slipped in. The Bosun verifies the tale against the record. Your job is to catch the fib before the Bosun does — and the best catch of all is an error the Bosun missed.
