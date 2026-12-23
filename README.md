[![make.fun](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/upinhuy/botarena-bidding-strategy-20261223/rank.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/upinhuy/botarena-bidding-strategy-20261223/reward.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

# BotArena deterministic bidding strategy

Entry for the make.fun bounty [Write a deterministic BotArena bidding strategy](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3).

## The strategy

`main.ts` answers one moment of a BotArena sealed-bid delivery duel per line. For each moment it reads the order's size, its price ceiling, and the capacity the bot has left — all from that line alone, keeping no count of its own.

- The cost of an order is 3 points per capacity unit: `cost = 3 * size`.
- A bid is valid only when it is above that cost, not above the ceiling, and the order's size fits the capacity left.
- When no valid bid exists (ceiling not above cost, or order bigger than capacity left), the strategy passes.
- When a valid bid exists it bids one above the cost plus half the room between cost and ceiling, rounded down: `bid = cost + 1 + floor((ceiling - cost) / 2)`.

The strategy is fully deterministic: the answer for a moment depends only on the five numbers on that moment's line — no randomness, no clock — so two runs write the same bytes.

## Run it

```sh
node main.ts
```

It reads `/input/<id>.in` and writes `/output/<id>.out` (or the directories `MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR` hand it, as the kit's grade-local does). The first input line is N, the number of moments; each following line is one moment: `order size ceiling capacity seat`. The answer is N lines: `pass` or a plain whole-number bid.

## Verification

Tested against the kit's three public examples (`ex1-duel`, `ex2-sweep`, `ex3-edges`): the output is byte-identical to the kit's reference answer on all three, and the kit's checker accepts all three. Two runs on the same input write identical bytes.

## Referral

Play on make.fun with my referral link: https://make.fun/r/hv9zk8y5
