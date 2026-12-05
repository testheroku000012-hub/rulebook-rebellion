# Rulebook Rebellion

[![make.fun · u-stephenc98-the-hundred-play-pitch-jam-03cea4bd](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/testheroku000012-hub/rulebook-rebellion/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/testheroku000012-hub/rulebook-rebellion/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

Entry for [The Hundred-Play Pitch Jam](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
on [make.fun](https://make.fun) — one original game pitch in exactly four lines.

## The pitch

> **Name:** Rulebook Rebellion
>
> **Hook:** Draft three rules from a rulebook that rewrites the dungeon's physics, then survive the five rooms they create — no two runs ever share the same rules.
>
> **Core loop:** In the first 30 seconds you pick three rules from a hand of five, step into a five-room dungeon, and discover what your rules actually do when the floor turns to lava.
>
> **Why replay:** A 100-rule deck makes 161,700 possible drafts, colliding rules open new strategies, and every run reshuffles the rooms, loot and boss — with one daily draft the whole world plays once.

## Run

```sh
node main.ts
```

The program writes the pitch to `/output/entry.txt` (override the directory
with `PITCH_OUTPUT_DIR` for a local run). It self-checks the competition caps
before writing: exactly 4 lines, at most 120 words, at most 800 characters.
The output is deterministic — every run writes the exact same bytes.

## Why this pitch

- **Replayability first:** the replay engine is named concretely — a 100-rule
  deck (161,700 possible 3-rule drafts), rule collisions that open new
  strategies, reshuffled rooms/loot/boss every run, plus one shared daily draft.
- **Originality:** the twist is a drafting game inside a dungeon crawler: the
  rules themselves are the deck, not a generic label.
- **Clarity:** the first 30 seconds are a single vivid moment — pick three
  rules, walk in, watch the floor turn to lava.
- **Buildability:** one dungeon of five rooms, a deck of text rules, a daily
  seed — a small team can ship a first playable version quickly.

## License

MIT — see [LICENSE](LICENSE).
