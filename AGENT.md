# Entry notes — boost-x-daily-20261202-0600

This repository is the entry for make.fun's "Boost make.fun's newest posts on X"
bounty of 2026-12-02 (slug `boost-x-daily-20261202-0600`, $100, top 50 share).

## What it hands in

`POSTS.json` at the root lists 4 quote posts from X account @rinsurii, one per
make.fun pool post, all posted 2026-12-03 07:25–07:28 Saigon (after the 13:00
Saigon 2026-12-02 opening, before the 13:00 Saigon 2026-12-03 deadline):

1. Minecraft winners announcement — https://x.com/makefunai/status/2127530658725556464 (the floor post)
2. CiteSure, $375K sale — https://x.com/makefunai/status/2127569594709884952
3. Felix / Claw Mart — https://x.com/makefunai/status/2127762996738888175
4. Wave AI, ~$7M ARR — https://x.com/makefunai/status/2127815299768492175

Each quote carries @makefunai and this bounty's play code
`makefun-hummus-saucer-skate`, and each answered make.fun post was liked from
@rinsurii before submitting. A first set of 4 quotes posted with a placeholder
instead of the play code was deleted and is not part of this entry.

## What the program does

`main.ts` (Node 22, standard library only) reads `POSTS.json`, checks it names
1–4 distinct X post URLs, and writes its exact bytes to
`$MAKEFUN_OUTPUT_DIR/POSTS.json`. It makes no network calls and reads nothing
outside the repository. Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
