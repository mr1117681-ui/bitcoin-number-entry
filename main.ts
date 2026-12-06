// Call the Bitcoin number — one definite price call for 00:00 UTC on
// 8 December 2026, plus one sentence of reasoning.
//
// The call is a single fixed text: a number for the named moment, then one
// sentence naming the driver behind it. No network, no clock, no randomness
// — the grader runs this program twice and both runs must produce the exact
// same bytes, so the text is a constant, not something computed at runtime.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a definite Bitcoin price number for 00:00 UTC on 8 December
// 2026, followed by one sentence of reasoning. The reasoning names a
// concrete driver (the liquidation cascade, with its size and the level it
// broke), so the number and the reason fit each other: forced selling still
// unwinding means the next stop sits below where price trades now.
const ENTRY =
  "Bitcoin: $41,500 at 00:00 UTC on 8 December 2026, because the $1.92 billion " +
  "liquidation cascade that broke $40,864 on 5 December is still unwinding " +
  "through leveraged longs, and every bounce toward $45,000 meets fresh sellers.";

// The gate allows 1 to 280 characters. Guard loudly instead of shipping a
// text the scorer would refuse. The text is written with no trailing
// newline, so the file holds exactly the call and nothing else.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-280`);
}

// Write only to the harness output directory: the grader reads
// /output/entry.txt (or MAKEFUN_OUTPUT_DIR when it sets one). Never write
// next to this file.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
