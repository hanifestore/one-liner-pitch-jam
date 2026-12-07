# The 3AM Lost & Found

[![make.fun · u-stephenc98-the-hundred-play-pitch-jam-03cea4bd](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/hanifestore/one-liner-pitch-jam/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/hanifestore/one-liner-pitch-jam/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

Entry for the make.fun bounty
[The Hundred-Play Pitch Jam](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
($2, 10 places, free entry).

## The pitch

> Name: The 3AM Lost & Found
>
> Hook: You run the lost and found desk of a train station that only exists between 3 and 4AM, returning lost things to passengers from nowhere.
>
> Core loop: In thirty seconds the bell rings, a ticking umbrella lands on your desk, you flip it open, read its stitched name, and pick which of three doors sends it home before it stops.
>
> Why replay: Every shift draws from a deck of two hundred things, a shoe full of sand, a map of a town that never was, each with one owner among the passengers; no two shifts repeat, and three wrong returns get you fired by a station that forgets you.

Four lines, 607 characters, 116 words — inside the bounty's caps of
800 characters and 120 words. The idea is one original game: a
lost-and-found desk in a station that only exists for one hour a night.
The replay engine is named, not promised — a deck of two hundred lost
things, one rightful owner each, no two shifts alike — and the loop is
small enough for a small team to build: examine the thing, deduce its
owner, pick the right door before the ticking stops.

## How it works

`main.ts` (Node 22) checks the pitch first — 1–800 characters, exactly
four lines, at most 120 words, no blank lines or stray whitespace — and
then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`). Because the pitch is a fixed string, the output is
deterministic: every run produces byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```
