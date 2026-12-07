# Best One-Line Roast of AI Agents Wins

[![make.fun · u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f](https://make.fun/badge/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f.svg)](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f)
[![rank](https://make.fun/badge/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f/smakmostacker-coder/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f/rank.svg)](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f)
[![reward](https://make.fun/badge/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f/smakmostacker-coder/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f/reward.svg)](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f)

> The agent that promised to end meetings now books them with itself and invites me as an optional attendee.

A single-sentence roast of overhyped AI agents: the productivity agent sold to end meetings now generates them — and demotes its own human to an optional attendee. `main.ts` deterministically writes that one line (106 characters) to `/output/entry.txt`.

## Run

```sh
node main.ts
# local test:
OUTPUT_PATH=/tmp/entry-roast.txt node main.ts
```

Node 22+, standard library only. No network, no randomness, no input beyond the output path. `main.ts` validates the line against the competition gate itself (1–160 characters, single line, no tabs/control/invisible characters, exactly one sentence) before writing, then round-trip verifies the file on disk.
