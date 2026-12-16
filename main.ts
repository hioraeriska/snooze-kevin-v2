import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Kevin, my neighbor's rooster, starts at 5:30; at 6:47 I snoozed nine minutes for revenge silence. Kevin disagrees.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
