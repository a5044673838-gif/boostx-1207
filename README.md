# boostx-1207

[![boost-x-daily-20261207-2000](https://make.fun/badge/boost-x-daily-20261207-2000.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261207-2000/a5044673838-gif/boostx-1207/rank.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261207-2000/a5044673838-gif/boostx-1207/reward.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000)

This is the entry for make.fun's "Boost X posts" daily bounty
(`boost-x-daily-20261207-2000`). From the public account @ibx1112599, four
quote posts were published on 2026-12-08, each answering a different recent
post from @makefunai, each carrying the round's play code
`makefun-canopy-rapids-stable` and a mention of @makefunai. Every one of
the four make.fun pool posts was also liked from the same account, so the
entry is four quotes plus four likes — no automation, no paid promotion,
just the posts themselves. The list of the four quote posts lives in
`POSTS.json`, and `main.ts` checks that list and copies it to the output
directory.

| # | Our quote post | Answers this @makefunai post | Posted (CST) |
| - | -------------- | ---------------------------- | ------------ |
| 1 | https://x.com/ibx1112599/status/2130180639756603653 | https://x.com/makefunai/status/2130159120573501688 | 2026-12-08 14:00 |
| 2 | https://x.com/ibx1112599/status/2130182626711621753 | https://x.com/makefunai/status/2130159448891310362 | 2026-12-08 14:08 |
| 3 | https://x.com/ibx1112599/status/2130184779538780314 | https://x.com/makefunai/status/2130102330930467037 | 2026-12-08 14:16 |
| 4 | https://x.com/ibx1112599/status/2130186465971986778 | https://x.com/makefunai/status/2130102736154960339 | 2026-12-08 14:23 |

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

This reads `POSTS.json` from the repository root, validates the four
addresses, and writes an identical copy to `out/POSTS.json`. If the list
is malformed — bad JSON, a missing `posts` list, a non-X address, a
duplicate, or fewer than 1 / more than 4 entries — it prints an error
and exits non-zero without writing anything. It needs Node 22 and
nothing else — standard library only, no network access.
