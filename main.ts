// Daily Solana Research Formula — writes the formula to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "1) 06:55 UTC daily run + 15-min checks 07:00-23:00 UTC. " +
  "2) Pull: Birdeye price/volume, Helius RPC on-chain (new mints, whale wallets), CoinGecko reference price, Santiment social volume. " +
  "3) Score: SOL 1h move beyond +/-5%, volume over 2x 24h average, whale transfer above $1M, sentiment spike over 3 sigma. " +
  "4) Alert Telegram when 2+ triggers fire: signal, size, source links; 2h cooldown per signal; one 07:00 digest. " +
  "5) Retry 3x with backoff; flag data over 10 min stale; if a feed is silent 30 min, send PIPELINE DOWN alert. " +
  "6) Log runs and scores to Postgres; weekly review prunes dead ones.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

if (FORMULA.length < 1 || FORMULA.length > 600) {
  throw new Error(`formula must be 1-600 chars, got ${FORMULA.length}`);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, FORMULA, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // chmod is best-effort on platforms that do not support it
}
console.log(`wrote ${outPath} (${FORMULA.length} chars)`);
