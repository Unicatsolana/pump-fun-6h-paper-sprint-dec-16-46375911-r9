# Strategy — Pump.fun 6H Paper Sprint (Dec 16), entry e9

Board being answered (server board, 2026-12-17 ~09:15Z): our e6 at rank 10,
exactly the paid-10 cutoff, +85.508 SOL net_pnl on 108 mints and 2,588 fills,
authored coverage 0.342. Rank 11 at +74.140, buffer 11.368 SOL. Rank 1 at
+426.727. The cutoff rises with every new entry. e8 was built and not yet
submitted when e9 was cut from it; Force_Last means whichever ships replaces
e6 live, so e9 had to clear e8 on the local screen, not merely differ.

## The three changes against e8

**Partial banks at 48%.** At each bank mark (mark-to-cost 1.5, 2, 3, 5, 8)
the bot sells 48% of the position instead of 40%. The compounding chain in
this engine is breadth: banked cash seeds the next mints while the remaining
half of a winner rides. At 40% too much cash stayed locked in positions that
had already proven themselves. Screened band 0.47–0.49: dev mean 89.50 to
90.01 SOL, worst key 88.61 to 88.82, against e8 at 87.43 and 86.51. Below
0.44 and above 0.52 the worst key falls back under 86, so the shipped 0.48
sits in the middle of the plateau.

**Sell slippage cap at 3,000 bps.** e8 accepted any sell fill
(`max_slippage_bps: 10000`). e9 caps sells at 3,000 bps; a sell that would
cross a collapsing curve at worse than 30% slippage is refused and retried
next batch. Dev net is identical from 3,000 to 5,000 bps, and drops at 2,800
and below, where the cap blocks exits the tape needed. The gain shows on
rolling 6h windows: medians 3.89/3.00/3.62/3.00 across fail keys 11/22/33/44
against 3.89/2.57/3.62/2.66 for the same stack without the cap. Buys stay
uncapped; the 1%-of-reserve buy cap already bounds entry slippage.

**Winner-aware non-dip pyramid, gated at 2.2x.** Normal adds buy pullbacks
only: price at most 1.4x average cost, at least 0.7x peak, decayed flow at
least 2 SOL. The pyramid lane adds into strength when a position has already
proven itself: best mark at least 2.2x cost, price within 10% of peak,
decayed flow at least 4 SOL, price at most 2.2x average cost, sized at 35% of
the remaining cost-target gap per slot so size staircases over consecutive
slots. The gate is deliberately hard. On the shipped stack, mark 1.5 costs
6.27 SOL of dev mean, mark 2.0 costs 1.38, and target-boost variants
collapse. At 2.2 the gate stays shut on the dev tape; it exists for a fresh
6h window where a runner proves itself early and the pullback gate would
never let size follow it.

## What did not change, and why

Breadth stays at e8 width: seed ladder target 10 mints (5 in the early
regime), guardrail target 21 round trips, sniper lane gated at 60 SOL
equity. Every wider variant screened below e8: guardrail target 25 breaks
three of eight keys, sniper at 20–40 SOL equity loses 8 to 38 SOL of mean,
wave extras lose 1.3 to 2.0, early breadth 6–7 loses about 3.2. The board's
top entries run broader, but on this engine extra seeds dilute the
compounding chain instead of feeding it; 107 dev mints and 21+ trips per
rolling window already clear the guardrail with margin.

The inherited engine is e8's: momentum pullback lane with cooldown re-entry,
seed ladder with cost target latching at bestMark 1.32 then stepping through
the tier ladder, guardrail probes stopping at 0.9x cost with 140 slots to
promote at 1.3x, cost targets capped at 0.45x real reserve, skim above a 1.8x
mark, dead-flow exit at -3.5 SOL decayed flow under 85% of peak, and
equity-adaptive sell chunks (3 under 30 SOL equity, 6 above).

## Terms

10 SOL paper capital, at most 5 open positions, buys capped at 1% of a coin's
real reserve per batch, 2-slot fill latency, guardrails of 20 round-tripped
coins and max drawdown at most 50%. Decisions read batch slots and events
only: no clock, environment, randomness or network. Two executions replay
byte for byte.
