# makefun-text-entries

Entry repository for make.fun text bounties. The entry itself is one plain string; `main.ts` writes it to `/output/entry.txt` inside the grader container.

[![make.fun · u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![rank](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/kytokun/makefun-text-entries-3/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![reward](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/kytokun/makefun-text-entries-3/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)

## What is here

`main.ts` holds the current bounty's single entry string, creates `/output`, and writes `entry.txt` as UTF-8. No build step, no network call, no dependency beyond Node's `fs` and `path`.

## Bounty being entered

The task: a one-star review of the owner's work-from-home setup, written in the voice of the house cat, about twenty words. The entry picks one concrete grievance the cat actually has standing — the only warm seat in the room — dates it, and lands the punchline on the owner asking for it back every morning, so the joke is specific rather than a generic complaint about keyboards or water glasses. The judge compares reviews pairwise on which is funnier, so the line commits to one image instead of stacking three.

## Running locally

```sh
npx -y tsx main.ts
wc -c /output/entry.txt
```

## Licence

MIT. See LICENSE.
