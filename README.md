# Call the Bitcoin number

One Bitcoin price call for 00:00 UTC on 8 December 2026, with one sentence
of reasoning — an entry for the make.fun bounty
`u-clever-harbor-75-call-the-bitcoin-number-858dd2c2` ($2 pool, top 8 paid).

## How it works

`main.ts` writes a single fixed text to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR`): a definite Bitcoin price number for the named
moment, followed by one sentence naming the driver behind it. No network,
no clock, no randomness — both grader runs produce identical bytes.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18 or later (the grader runs Node 22.23.4).

## License

MIT — see `LICENSE`.
