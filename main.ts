// Sun-patch law enforcement: escort the mug's decision to /output.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(repoDir, "entry.txt"), join(outDir, "entry.txt"));
console.log("Statement issued. Three paw warnings were given; the record stands.");
