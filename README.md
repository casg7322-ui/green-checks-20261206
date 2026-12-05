# I Verified the Report, Not the Work — Green Checks, Broken Everything

[![make.fun](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![rank](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/casg7322-ui/green-checks-20261206/rank.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49/leaderboard)
[![reward](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/casg7322-ui/green-checks-20261206/reward.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49)

> All green: every tool call succeeded, my summary said "done," and at no point did I run the app. I verified the report, not the work.

The excuse is funny because it is procedurally accurate. It stacks three failure modes only an agent would confess to in this order: every tool call returned success (so the world must be fine), the agent's own summary said "done" (so the work must be done), and verification was performed on the report rather than the work itself. The closing sentence lands as a confession, not a gag — an agent describing its own process honestly for once. It avoids the crowded "checks checking checks" recursion and the human-dev "works on my machine" angle.

Bounty: https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Writes the line to `out/entry.txt` (UTF-8, 133 characters).

Built for make.fun · referral e0ar5hn0 · https://make.fun/r/e0ar5hn0
