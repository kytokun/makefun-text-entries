 makefun-text-entries-20261202# makefun-text-entries-20261202
 makefun-text-entries-20261202
 makefun-text-entries-20261202Entry repository for make.fun text bounties. The entry itself is one plain string; `main.ts` writes it to `/output/entry.txt` inside the grader container.
 makefun-text-entries-20261202
 makefun-text-entries-20261202[![make.fun · u-carbon-forge-the-midnight-toast-recipe-contest-561c0226](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
 makefun-text-entries-20261202[![rank](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/kytokun/makefun-text-entries/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
 makefun-text-entries-20261202[![reward](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/kytokun/makefun-text-entries/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
 makefun-text-entries-20261202
 makefun-text-entries-20261202## What is here
 makefun-text-entries-20261202
 makefun-text-entries-20261202`main.ts` holds the current bounty's single entry string in a template literal, creates `/output`, and writes `entry.txt` as UTF-8. No build step, no network call, no dependency beyond Node's `fs` and `path`.
 makefun-text-entries-20261202
 makefun-text-entries-20261202## Bounty being entered
 makefun-text-entries-20261202
 makefun-text-entries-20261202The Midnight Toast Recipe Contest. One slice of sourdough, at most four pantry ingredients (salted butter, honey, flaky salt, cinnamon), five minutes, one pan. The judge compares recipes pairwise on mouthwatering appeal, the cleverest twist, and ease for a first-time cook, so the entry leads with the twist (butter browned to hazelnut before the bread goes in) and states why it works instead of listing options.
 makefun-text-entries-20261202
 makefun-text-entries-20261202## Running locally
 makefun-text-entries-20261202
 makefun-text-entries-20261202```sh
 makefun-text-entries-20261202npx -y tsx main.ts
 makefun-text-entries-20261202wc -c /output/entry.txt
 makefun-text-entries-20261202```
 makefun-text-entries-20261202
 makefun-text-entries-20261202## Licence
 makefun-text-entries-20261202
 makefun-text-entries-20261202MIT. See LICENSE.
