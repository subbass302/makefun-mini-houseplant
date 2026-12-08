// Entry for "Your Houseplant's One-Line Review of You" (make.fun Mini).
// Writes one line (159 chars) to /output/entry.txt: two stars, honestly.
import { mkdirSync, writeFileSync } from "node:fs";

const HOUSEPLANT_LINE = `★★☆☆☆ Waters me like a New Year's resolution — daily in January, then "oh, you're still alive?" by March. Sunlight adequate. Emotional support: I do all of it.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", HOUSEPLANT_LINE, "utf8");
