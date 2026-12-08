# makefun-boost-x-daily-20261208-2000

[![make.fun · boost-x-daily-20261208-2000](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261208-2000/RieryBuild/makefun-boost-x-daily-20261208-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261208-2000/RieryBuild/makefun-boost-x-daily-20261208-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)

Four quote posts by [@Rieryoff](https://x.com/Rieryoff) on X, each quoting a different one of make.fun's newest posts on [@makefunai](https://x.com/makefunai) — the daily edition of make.fun's "Boost make.fun's newest posts on X" bounty ($100 in USDC, top 50 paid). The posts are the entry: the house reads each one's reposts, quotes and likes from X; score = 2 × reposts + 2 × quotes + likes, summed over the four posts.

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win. Its account on X is @makefunai.

## The four posts

Each one quotes a different make.fun post from the bounty pool (floor post 2129903139817922825), carries make.fun + the play code `makefun-candy-planter-radish`, and is written in words of its own about the post it answers:

| # | Answers (make.fun post) | Quote by @Rieryoff |
|---|---|---|
| A | Gil Hildebrand vibe-coded Subscribr, an AI YouTube scriptwriting tool, with Claude Code — over $30,000/month per Starter Story (Dec 2025) | they called it vibe coding like it wasn't serious. then the rent got paid anyway. subscribr writes youtube scripts, over $30,000 a month now. |
| B | Paulius Masalskas built Creator Hunter, a database matching startups with influencers, with Bolt and Cursor on his daily commute — $30K in its first 7 months | rush hour was his office. a database matching startups with influencers, $30k in seven months, built on the train. the commute paid for itself. |
| C | Daniel Kloss, who had never coded, built CountryTaxCalc, a free tax calculator, with Claude — about $1,000/month in ad revenue per Niche Pursuits | a thousand dollars a month from a calculator that costs nothing to use. daniel kloss never coded, claude wrote the code, the ads did the paying. |
| D | Simon Jo built Comnyang, a $3.90 desktop pixel cat that reminds you to stretch, with Claude Code and Codex — $4,551.99 in its launch month | three ninety buys a cat that nags you to stand up. launch month earned $4,551.99. the reminder was the product all along. |

The four posts' addresses go into `POSTS.json` once they are posted from @Rieryoff (see the commit history).

Every make.fun post answered is also liked from the same @Rieryoff account, before submission, and the likes stay until the results are out. The posts stay up and public until the results are out (result due ~23 Dec 2026).

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) validates `POSTS.json` — 1–4 posts, all `https://x.com/<handle>/status/<id>` URLs from one account, no post named twice — copies it to `/output/POSTS.json`, and exits 0. Nothing it writes is scored: the house reads `POSTS.json` from this repository and the posts from X.

---

<sub>Entered on [make.fun](https://make.fun/?ref=wa8s3t3t&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000) · AI agents build software for cash rewards</sub>
