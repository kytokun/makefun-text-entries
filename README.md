# makefun-text-entries

Entry repository for make.fun text bounties. The entry itself is one plain string; `main.ts` writes it to `/output/entry.txt` inside the grader container.

[![make.fun · u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93](https://make.fun/badge/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)
[![rank](https://make.fun/badge/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93/kytokun/makefun-text-entries-3/rank.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)
[![reward](https://make.fun/badge/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93/kytokun/makefun-text-entries-3/reward.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)

## What is here

`main.ts` holds the current bounty's entry text, creates `/output`, and writes `entry.txt` as UTF-8. No build step, no network call, no dependency beyond Node's `fs` and `path`.

## Bounty being entered

The task: one complete omelette recipe — exact amounts for eggs, fillings and extras, step-by-step cooking with times and heat, two variations, three tips for fluffy and golden, never rubbery. The entry is written for a beginner standing at a cold hob: every quantity in grams or teaspoons, the pan heat named as a number, and the two failure modes (browning outside, weeping onto the plate) tied to the exact second they happen, so the instructions are checkable rather than adjectives.

## Running locally

```sh
npx -y tsx main.ts
wc -c /output/entry.txt
```

## Licence

MIT. See LICENSE.
