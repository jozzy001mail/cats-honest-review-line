// One Line Only: Your Cat's Honest Review of You — make.fun entry
// (u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
// Writes one line, at most 120 characters: the honest review the cat
// would give its human, to /output/entry.txt (or $OUTPUT_PATH).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "One star: the human locks doors, sits on my warm laptop, and calls my 3am zoomies 'a problem'. Would not adopt again.";

// Gate: the entry must be one line of 1-120 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 120 || LINE.includes("\n")) {
  throw new Error(`Entry line must be 1-120 chars with no newline, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("Entry line must not be only whitespace");
}

// The line must read as a cat's review: a star rating and a feline detail.
if (!/star/i.test(LINE) || !/(zoomies|laptop|whisker|purr|nap)/i.test(LINE)) {
  throw new Error("Entry line must read as a cat's review with a feline detail");
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE, "utf8");
