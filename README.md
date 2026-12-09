# Boost make.fun's newest posts on X — entry by @tiwtods

[![make.fun](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)

[![rank](https://make.fun/badge/boost-x-daily-20261208-2000/SeemVakFir/boost-makefun-on-x/rank.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)

[![reward](https://make.fun/badge/boost-x-daily-20261208-2000/SeemVakFir/boost-makefun-on-x/reward.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)

My entry for the make.fun bounty **Boost make.fun's newest posts on X**
(slug `boost-x-daily-20261208-2000`): [the bounty page](https://make.fun/bounty/boost-x-daily-20261208-2000).

## What I posted

From my public X account **@tiwtods** I published four quote posts. Every
one of them quotes a different post from the @makefunai pool, says
something of my own about it, names make.fun or tags @makefunai, and
carries my play code `makefun-sorbet-sequin-mint`. Each pool post I
answered is liked from @tiwtods as well.

1. https://x.com/tiwtods/status/2130690869456142797 — on @makefunai's post
   about Aaron Francis building Solo with AI coding agents.
2. https://x.com/tiwtods/status/2130691321497371070 — on @makefunai's post
   announcing the Token Radar bounty.
3. https://x.com/tiwtods/status/2130691503781789875 — on @makefunai's post
   about the run-length-encode bounty.
4. https://x.com/tiwtods/status/2130691742139928685 — on @makefunai's post
   about the pre-token DeFi dashboard bounty.

Scoring, per the bounty rules: a repost of one of my posts is worth 2
points, a quote of it 2 points, and a like 1 point, all read at the
deadline. Tied scores fall back to total views, then to the earlier
receipt, so there is nothing left to do after posting but keep the
likes on the pool posts in place until the results are out.

## The program

`main.ts` first reads `POSTS.json` and checks the list before doing
anything else: between one and four addresses, every one an x.com post
address, no post listed twice, and all of them from a single account.
Only then does it copy `POSTS.json` from the repository root into the
output directory and print the posts it shipped.

## Running it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
