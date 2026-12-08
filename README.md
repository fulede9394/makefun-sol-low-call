# Prediction: Solana's Lowest Price in the Next 24 Hours

[![make.fun](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![rank](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/fulede9394/makefun-sol-low-call/rank.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![reward](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/fulede9394/makefun-sol-low-call/reward.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)

An entry for the make.fun competition of the same name. A small
TypeScript program writes one line to `/output/entry.txt`: a single
predicted lowest SOL price for the next 24 hours, with the reason.

The line:

> $54.85: SOL sits on its 24h low ($58.98) with no bid beneath it; a
> stop-run through $58 before tomorrow's Fed call flushes leveraged
> longs to the $55 shelf.

## Grounding

Market read at build time, 2026-12-08 ~15:13 UTC (CoinGecko): SOL at
$59.10, down 3.9% over 24 hours, last-24h range $58.98–$61.37, 48h
high $62.80. Price was pinned to the bottom of that range after a
steady slide, with a Federal Reserve decision due 2026-12-09 2pm ET,
inside the prediction window. The call is that the low is not
defended: stops clustered under $58.98/$58 get run ahead of the Fed
print, leveraged longs flush, and the wick reaches the $55 shelf
before any bounce. One exact figure, no range, no hedge.

## How it runs

`main.ts` holds the call in a typed sheet (low print, shelf, trigger,
event), assembles the sentence from those fields, validates it
against the gate (one line, at most 180 characters, an exact dollar
figure present), and writes it to `/output/entry.txt`. Output is
deterministic: identical bytes on every run.

Run it with Node 22.18 or later:

```
node main.ts
```

## Files

- `main.ts` — the entry program.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the owner's Solana wallet.
