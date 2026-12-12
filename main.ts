import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "You didn't spend me, you evicted me: $500 to your landlord, $112 to Amazon at 1 a.m. for a neck massager, and $38 on fancy cheese you ate standing in front of the fridge.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n");
console.log(text);
console.log(`Characters: ${text.length}`);
