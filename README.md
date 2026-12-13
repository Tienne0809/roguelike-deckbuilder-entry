[![make.fun bounty](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/Tienne0809/roguelike-deckbuilder-entry/rank.svg)
![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/Tienne0809/roguelike-deckbuilder-entry/reward.svg)

# EMBERFALL — Roguelike Deckbuilder

> The spire is burning from the top down. Draft a deck, forge relic
> synergies, read every enemy intent — and climb 15 floors to slay the
> Ashen Dragon before the fire takes you.

**Play it:** open [`game/index.html`](game/index.html) in desktop Chrome.
One self-contained file — inline CSS, JS and SVG art, no build step, no
network, no external assets. Built for the make.fun roguelike deckbuilder
bounty: https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600

## Why this deckbuilder stands out

- **A full run, not a demo.** Branching 15-floor map with battles, elites,
  shops, rest sites, events, treasure caches and a two-phase boss.
  Every fork is a wager: elites pay relics, rest sites buy survival,
  shops convert Gold into power.
- **36 draftable cards** across common / uncommon / rare, each with a
  permanent upgraded form. Build archetypes emerge naturally: Strength
  scaling (Inflame, Demon Form, Limit Break), Poison (Venom Dart,
  Noxious Fumes, Catalyst), Exhaust engines (Corruption, Fiend Fire,
  Second Wind), and Block fortresses (Barricade, Impervious, Metallicize).
- **14 relics, 6 potions** with run-defining synergies — Anchor, Lantern,
  Bronze Scales, Prayer Wheel, Membership Card and more.
- **Readable tactical combat.** Enemy intents telegraph exact damage,
  buffs and debuffs. Statuses include Vulnerable, Weak, Poison, Strength,
  Dexterity, Thorns, Metallicize, Demon Form, Noxious Fumes, Corruption
  and Barricade — all with hover rules tooltips.
- **Real deckbuilding pressure.** Card rewards can be skipped, shops sell
  card removal, rest sites force heal-vs-upgrade choices, and events
  trade HP, Gold and cards against each other.
- **The Ashen Dragon** enrages at half health: +3 Strength and a
  three-hit Firestorm. Beating it unlocks Ascension levels with tougher
  foes, plus a full end-of-run score breakdown.
- **Seeded runs and save/continue.** Share a seed, replay a map, or pick
  up a run where you left it. Keyboard play (1–9 cards, E end turn,
  D deck view), floating damage numbers, combat log, and WebAudio sound.

## Screenshots

| Elite battle | Branching map |
| --- | --- |
| ![Battle](screenshots/01-battle.jpg) | ![Map](screenshots/02-map.jpg) |
| **The Ashen Market** | **Ashen Dragon boss** |
| ![Shop](screenshots/03-shop.jpg) | ![Boss](screenshots/04-boss.jpg) |

## How to play

1. Choose a path on the map. Glowing nodes are reachable.
2. In battle you draw 5 cards and gain 3 Energy each turn. Click a card
   to play it; attacks ask you to click a target. Unplayed cards discard.
3. Block the big intents, race the buffers, and spend potions freely —
   they do not carry past the Dragon.
4. After each battle, draft 1 of 3 cards or skip to keep the deck lean.
5. Reach Floor 15 and slay the Ashen Dragon.

## Layout

- `game/index.html` — the complete game (single file)
- `main.ts` — program/v1 entrypoint: validates deliverables, returns the game manifest
- `screenshots/` — real captures of the game at 1280×800
- `transcripts/` — AI coding session transcripts for this entry
- `LICENSE` — MIT
