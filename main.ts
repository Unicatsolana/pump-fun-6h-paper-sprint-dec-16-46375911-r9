// Pump.fun 6H Paper Sprint (Dec 16), entry e9.
//
// Wiring only. Every trading decision lives in
// strategy.ts; this file hands that strategy, with its
// shipped parameter table, to the kit SDK shim in
// vendor/makefun-bot.ts and does nothing else.
//
// Board state this entry answers (server board,
// 2026-12-17 ~09:15Z): our e6 at rank 10, exactly the
// paid-10 cutoff, +85.508 SOL net_pnl, rank 11 at
// +74.140, rank 1 at +426.727. e9 is cut from the
// unsubmitted e8 and buys margin three ways: partial
// banks take 48% at each bank mark instead of 40%,
// sell orders cap slippage at 3,000 bps, and a
// winner-aware non-dip pyramid gate opens only past a
// 2.2x best mark near the peak with strong flow.
// Pyramid gate, exactly as audited in AUDIT.md:
// bestMark >= 2.2x cost, price within 10% of peak,
// flow decay >= 4 SOL, price at most 2.2x avg cost,
// step 35% of the gap per slot in consecutive slots.
// Local sim only, not board evidence: dev 8-key mean
// +90.01 SOL (worst key +88.82, official key +89.23)
// on 2,257 fills over 107 mints, against e8's +87.43 /
// +86.51 / +87.92; rolling 6h medians 3.89/3.00/3.62/
// 3.00 across fail keys 11/22/33/44 against e8's
// 3.59/2.97/3.21/2.66, guardrail pass 12/11/12/12 of
// 13 for both. TEST_RESULTS.md has the screen;
// AUDIT.md has the cutoff audit.
//
// Harness terms: 10 SOL paper capital, at most 5 open
// positions, buys capped at 1% of a coin's real reserve
// per batch, 2-slot fill latency, guardrails of 20
// round-tripped coins and max drawdown at most 50%. No
// clock, environment, randomness or network reads
// anywhere in the entry.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot({ onBatch: createStrategy(DEFAULT_PARAMS) });
