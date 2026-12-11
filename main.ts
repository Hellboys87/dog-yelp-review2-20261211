// Your Dog's One-Line Yelp Review of Living With You
//
// The joke is built like a real Yelp review from a long-suffering
// roommate: a middling star rating up front, then the complaint.
// The blanket-hogging and vacuum-grade snoring set up a dog who
// clearly has grounds to move out.
//
// The turn is the exact household detail: every Friday, precisely
// one fry gets "accidentally" dropped. That single, suspiciously
// regular fry is the bribe that keeps the reviewer loyal, and
// "this good boy renews" lands the lease joke in dog voice.
//
// One line, pinned to one household, no generic kibble grumbling.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const outputPath = "/output/entry.txt";

const line =
  "★★★☆☆ He hogs the whole blanket, snores like a broken vacuum, and still calls it 'our' bed — but every Friday he 'accidentally' drops exactly one fry, so this good boy renews the lease.";

// Guard the competition rules before writing anything:
// the entry must be a single line of at most 199 characters.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be exactly one line.");
}
if ([...line].length > 199) {
  throw new Error(`Entry is ${[...line].length} characters; limit is 199.`);
}

// Make sure the output directory exists, then write the review.
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");

console.log(line);
console.log(`Wrote ${[...line].length} characters to ${outputPath}`);
