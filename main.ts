// One short note for the bathroom mirror: warm first, funny second,
// readable at a glance before the coffee kicks in.
// Gate: 1 to 140 characters, one line, non-empty.

import * as files from "node:fs";
import * as paths from "node:path";

const line =
  "Morning, survivor — coffee's on, the good mug is yours, and that hair has clearly made its own plans today. Go get 'em.";

const shapeRules: Array<[string, boolean]> = [
  ["note must hold some text", line.trim().length > 0],
  ["note must stay within 140 characters", line.length <= 140],
  ["note must stay on one line", !line.includes("\n")],
];

for (const [complaint, passed] of shapeRules) {
  if (!passed) {
    throw new Error(`Mirror note failed its shape check: ${complaint}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
files.mkdirSync(outDir, { recursive: true });
files.writeFileSync(paths.join(outDir, "entry.txt"), line, { encoding: "utf8" });
