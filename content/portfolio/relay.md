---
name: Relay
title: Messages change trains here.
short: strfry-based station
what: A strfry-based relay that checks itself against its invariants. The station the rest arrives at.
habitat: Shallows · protocols
state: "[status]"
line: 5
order: 5
color: "#1C7FA6"
station_address: true
stops:
  - [Accept, Signed events arrive.]
  - [Check, Against the station’s rules and invariants.]
  - [Store, "Kept, and copied where you chose."]
  - [Serve, To clients and other stations.]
  - [Heal, Drift becomes an issue an agent fixes.]
facts:
  - strfry-based; design patterns borrowed where they help.
  - "Self-checking through the invariant compiler: the first use case."
  - "Host your own: home box, rented server, or managed by us — keys and data move with you."
  - "Planned: a Nostr-to-email bridge for people not on Nostr yet."
board:
  - [relayed, kind 1]
  - [zap receipt, "9735"]
  - [relay list, "10002"]
  - [group message, kind 9]
  - [commitment draft, ACN draft]
  - [invariant pass, —]
---
A relay is a station: it has rules, speaks some NIPs and not others, and carries its own traffic. Ours runs its invariants continuously. Yours can too — host one at home, on a rented server, or with us for now.
