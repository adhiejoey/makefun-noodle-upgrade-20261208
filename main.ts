// One Packet, One Genius Upgrade
// Writes one vivid sentence (max 180 characters) naming the single best
// real-world upgrade for a packet of instant noodles to
// $MAKEFUN_OUTPUT_DIR/entry.txt (falls back to /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Crisp a spoonful of dried shrimp in the seasoning oil until it crackles, then scatter them over the noodles so the broth turns briny and smoky while every spoonful ends in crunch.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
