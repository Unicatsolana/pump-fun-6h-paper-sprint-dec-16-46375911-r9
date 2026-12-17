# Test results — Pump.fun 6H Paper Sprint (Dec 16), entry e9

Board state being answered (server board, 2026-12-17 ~09:15Z): our e6 at
rank 10, exactly the paid-10 cutoff, net_pnl +85.508 SOL, rank 11 at +74.140,
rank 1 at +426.727. e8 was built but not submitted. Force_Last: the shipped
entry replaces e6 live, so e9 had to clear e8 on the local screen. Every
number below is local sim, an iteration tool only. None of it is board
evidence, and no local number here proves margin on the board. The final is
a fresh 6h window, so the screen weights rolling 6h windows and multi-key
stability alongside the dev path.

Method: the kit pilot local engine, reproduced first against e8's published
screen: official key +87.915 SOL, 2,248 fills, 107 mints, 8-key mean +87.432,
worst key +86.508, rolling medians 3.59/2.97/3.21/2.66. Dev scored as the
mean over 8 failed-tx keys (official seed plus keys 11/22/33/44/55/66/77),
plus thirteen rolling 6h windows cut from the dev tape (54,000 slots each,
27,000 step, fresh 10 SOL, only mints created inside the window): median,
guardrail pass (20+ distinct round-tripped mints, drawdown at most 50%).
The shipped `strategy.ts` was then run through the same engine as shipped:
official +89.226217, 2,257 fills, 107 mints, 107 trips, drawdown 0.160, and
two reruns reproduced net and fills exactly. Deterministic, byte for byte.

## Diagnosis

e6 sits on the cutoff line itself, and e8 bought only +0.68 SOL of dev mean
over e6. The screen asked where size was stranded. Two places: bank rungs
sold only 40% of a proven winner, leaving cash locked while the breadth
chain waited for seeds; and sell orders accepted any fill, including exits
crossing a collapsing curve in the fresh-window regime. A third candidate,
pyramiding into strength, was screened hard because the top of the board
runs it, and it kept losing until the gate was raised to a proven-runner
mark.

## What shipped

Three changes inside the e8 engine, nothing else:

- `bankFrac` 0.40 -> 0.48: each bank mark (1.5/2/3/5/8x cost) sells 48% of
  the position. Plateau 0.47–0.49: dev mean 89.74 / 90.01 / 89.50, worst key
  88.74 / 88.82 / 88.66. At 0.44 the worst key drops to 85.62, at 0.52 to
  85.57, at 0.25 mean falls to 81.80. The shipped value is the plateau
  center, and its rolling medians (3.89/2.57/3.62/2.66 before the slippage
  cap) already match or beat e8 on three of four keys.
- `sellSlipBps` 10000 -> 3000: sell orders cap slippage at 3,000 bps. Dev
  net identical across 3,000–5,000; 2,800 drops mean to 88.62, 2,500 to
  87.10, 2,000 to 83.83, so 3,000 is the tightest cap that never blocks a
  dev exit. On rolling windows it lifts every median: 3.89/3.00/3.62/3.00
  against 3.89/2.57/3.62/2.66 without it, pass unchanged at 12/11/12/12.
- Winner-aware non-dip pyramid at `pyrMark` 2.2: best mark at least 2.2x
  cost, price within 10% of peak, decayed flow at least 4 SOL, price at most
  2.2x average cost, 35% of the remaining gap per slot. Dev-identical to
  the stack without it, because no dev position meets the gate while a gap
  remains. Looser gates on the shipped stack: mark 2.0 mean 88.65, mark 1.5
  mean 83.77, mark 1.5 at 15% steps mean 86.17. Consecutive-slot-only adds
  (last buy within 1–5 slots) never trigger at any mark, because the
  pullback add closes the gap or the pending buy covers it.

| Entry | Dev mean | Dev worst | Official | Fills/mints | Roll med k11/22/33/44 | Pass |
|---|---|---|---|---|---|---|
| e6 (board rank 10) | +86.75 | +86.03 | +87.39 | 2,469 / 107 | 2.68/2.61/2.68/2.68 | 12/11/12/12 |
| e8 (unsubmitted) | +87.43 | +86.51 | +87.92 | 2,248 / 107 | 3.59/2.97/3.21/2.66 | 12/11/12/12 |
| **e9 shipped** | **+90.01** | **+88.82** | **+89.23** | **2,257 / 107** | **3.89/3.00/3.62/3.00** | **12/11/12/12** |

e9 dev nets by key: 89.2/91.1/90.6/88.8/89.2/91.8/89.6/89.8. Every key
clears e8's mean; the worst key clears e8's worst by 2.31 SOL. Rolling trips
are 21+ in every window, keeping the one-trip margin over the 20-trip
guardrail. Harness-rejected orders on the official key: 323 for e9 against
315 for e8 (max-order-size class rejections from the ladder hitting the 1%
buy cap; no variant screened reaches zero, including e6).

## Screened and rejected

Dev figures are 8-key means; e8 base +87.43, shipped stack +90.01.

- **Pyramid into strength, loose gates** (mark 1.32–2.0, flow 2–10, step
  20–100% of gap, peak floor 0.8–0.95): mean 83.77 to 88.65 on the shipped
  stack. Target-boost pyramiding collapses outright (boost 1.25 mean 74.84,
  boost 1.5 mean 51.57). Only the 2.2 gate survives, by staying shut on dev.
- **More breadth** (guardrail target 25/30/40, sniper equity gate 20/30/40,
  wave extra 2–3, early breadth 6–7, breadth target 11, breadth flow
  1.5–3.5): mean 49.53 to 87.60, several with broken keys. Breadth is
  already bought; more seeds dilute the compounding chain.
- **Early stop looser** (0.72): mean 90.33 stacked, but rolling medians fall
  to 1.95/-0.40/2.36/1.40. The dev gain is long-tape only; the fresh window
  pays for it. Rejected on rolling evidence.
- **Sell chunks 4** in the early regime: mean 89.77 stacked, rolling medians
  1.70/0.76/1.75/2.67. Same rejection.
- **Skim changes** (arm 1.5 mean 61.73 stacked, arm 2.2 mean 85.13, frac 0.1
  mean 88.22, frac 0.3 mean 89.80 with worst key 86.27): each loses mean or
  worst key against the shipped stack.
- **Bank marks moved** (early ladder mean 74.63, late ladder 75.64 on the e8
  base): the mark ladder is load-bearing; only the fraction moved.
- **Sizing and exit knobs** (seed frac, tier marks/fracs, reserve cap,
  conviction, add flow/mult/dip floor, stop/trail/flow/time exits, momentum
  gates, flow half-life): each screened on the e8 base; none beat it by more
  than noise except the bank fraction, and the two that did (early stop,
  breadth frac 0.01) failed the rolling check when stacked.
