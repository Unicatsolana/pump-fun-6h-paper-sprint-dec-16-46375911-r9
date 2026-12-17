# Bank half the winner — Pump.fun 6H Paper Sprint (Dec 16), entry e9

[![make.fun · u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911/Unicatsolana/pump-fun-6h-paper-sprint-dec-16-46375911-r9/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911/Unicatsolana/pump-fun-6h-paper-sprint-dec-16-46375911-r9/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911)

A deterministic paper-trading bot for the `pumpfun-replay` harness: 10 SOL of
paper capital, at most 5 open positions, buys capped at 1% of a coin's real
SOL reserve per batch, 2-slot fill latency, scored on net PnL over a fresh 6h
window.

On the server board at build time (2026-12-17 ~09:15Z) our e6 held rank 10,
exactly the paid-10 cutoff, at +85.508 SOL, with rank 11 at +74.140 and rank 1
at +426.727. e9 is cut from the unsubmitted e8 and changes three things:

- **Partial banks take 48%** of a position at each bank mark (1.5/2/3/5/8x
  cost), up from 40%. Cash from a proven winner returns to the breadth chain
  sooner; the half left running keeps compounding. The 0.47–0.49 band is a
  plateau on the dev screen, so 0.48 is not a spike.
- **Sell orders cap slippage at 3,000 bps.** Dev net is unchanged from 3,000
  to 5,000 bps, and 2,800 or below starts blocking exits the tape needed. On
  rolling 6h windows the cap lifts the median on all four fail keys.
- **Winner-aware non-dip pyramid, gated at a 2.2x best mark.** A proven
  runner still within 10% of its peak, with decayed flow of at least 4 SOL,
  may add into strength one 35%-of-gap step per slot. Looser gates lost
  money on the screen: mark 1.5 costs 6.27 SOL of dev mean, mark 2.0 costs
  1.38.

Breadth stays at e8 width. Wider seed targets, more guardrail trips, earlier
sniper entry and wave extras all screened below e8. The rest is the inherited
four-lane engine: momentum pullback entries with cooldown-gated re-entry, a
seed ladder whose cost target latches with the best mark, skim on proven
positions, adds into pullbacks with live flow, dead-flow exit, and an
equity-gated sniper lane.

Local sim only, not board evidence: dev 8-key mean +90.01 SOL, worst key
+88.82, official key +89.23, against e8's +87.43 / +86.51 / +87.92. Rolling
6h medians across fail keys 11/22/33/44 are 3.89/3.00/3.62/3.00 against e8's
3.59/2.97/3.21/2.66, guardrail pass 12/11/12/12 of 13 for both.
`TEST_RESULTS.md` carries the full screen, `STRATEGY.md` the mechanism,
`AUDIT.md` the cutoff audit.
