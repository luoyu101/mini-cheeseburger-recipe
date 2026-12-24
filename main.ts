import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Smash beef, salt it like you mean it, cheese on top, bun toasted, eat over the sink like a professional.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
