// Your Dog's One-Line Yelp Review of Living With You
//
// The joke is built like a real Yelp review from a long-suffering
// tenant: a two-star rating up front, then the complaint. Calling
// the owner "Landlord" frames the whole household as a bad rental.
//
// The sharpest grievance is the hypocrisy a dog would actually
// notice: locked out of the bathroom, yet followed outside by a
// man carrying a bag, ready to applaud a poop. The stolen couch
// cushion adds a second, petty, very specific household crime.
//
// The turn is the bribe: the 2 a.m. fridge-cheese tax. It is the
// only thing stopping the reviewer from reporting the landlord
// to the squirrels — the highest authority a dog recognises.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const outputPath = "/output/entry.txt";

const line =
  "★★☆☆☆ Landlord locks me out of the bathroom, follows me outside with a bag to applaud my poop, and hogs my couch cushion; only the 2 a.m. fridge-cheese tax stops me reporting him to the squirrels.";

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
