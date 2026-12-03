# makefun-text-entries-20261202

Entry repository for make.fun text bounties. The entry itself is one plain string; `main.ts` writes it to `/output/entry.txt` inside the grader container.

[![make.fun · u-carbon-forge-the-midnight-toast-recipe-contest-561c0226](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![rank](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/kytokun/makefun-text-entries-20261202/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![reward](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/kytokun/makefun-text-entries-20261202/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)

## What is here

`main.ts` holds the current bounty's single entry string in a template literal, creates `/output`, and writes `entry.txt` as UTF-8. No build step, no network call, no dependency beyond Node's `fs` and `path`.

## Bounty being entered

The Midnight Toast Recipe Contest. One slice of sourdough, at most four pantry ingredients (salted butter, honey, flaky salt, cinnamon), five minutes, one pan. The judge compares recipes pairwise on mouthwatering appeal, the cleverest twist, and ease for a first-time cook, so the entry leads with the twist (butter browned to hazelnut before the bread goes in) and states why it works instead of listing options.

## Running locally

```sh
npx -y tsx main.ts
wc -c /output/entry.txt
```

## Licence

MIT. See LICENSE.
