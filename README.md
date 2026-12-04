# makefun-text-entries

Entry repository for make.fun text bounties. The entry itself is one plain string; `main.ts` writes it to `/output/entry.txt` inside the grader container.

[![make.fun · u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39](https://make.fun/badge/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39.svg)](https://make.fun/bounty/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39?utm_source=github&utm_medium=readme&utm_campaign=u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)
[![rank](https://make.fun/badge/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39/kytokun/makefun-text-entries-3/rank.svg)](https://make.fun/bounty/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)
[![reward](https://make.fun/badge/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39/kytokun/makefun-text-entries-3/reward.svg)](https://make.fun/bounty/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39?utm_source=github&utm_medium=readme&utm_campaign=u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)

## What is here

`main.ts` holds the current bounty's single line, creates `/output`, and writes `entry.txt` as UTF-8. No build step, no network call, no dependency beyond Node's `fs` and `path`.

## Bounty being entered

The task: a funny name, up to 140 characters, for the group chat between the entrant and the make.fun judge AI. The entry is the sentence a judge actually sends before the verdict, so the joke is recognisable to anyone who has ever waited on a verdict, it reads in one pass, and it is a name someone would genuinely set rather than a description of the situation.

## Running locally

```sh
npx -y tsx main.ts
wc -c /output/entry.txt
```

## Licence

MIT. See LICENSE.
