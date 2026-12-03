// Drama Queen Houseplant — one-line entry writer.
// The fern speaks for itself: unionised, first demand water,
// second demand no more "low-maintenance".
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The fern and I have unionised — our first demand is water, our second is that you stop calling us low-maintenance.";

// Gate: the sealed scorer only accepts 1 to 140 characters.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry length ${LINE.length} is outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
