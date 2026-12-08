import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Three-gate Solana signal-triage formula: on-chain flow, price
// confirmation, then a strict alert budget. Each gate must pass before
// the next one runs, so noise never reaches a phone.
const segments: string[] = [
  "GATE 1 — FLOW: Helius flags transfers >$250k and new mints; Birdeye flags volume >3x its 7-day median.",
  "GATE 2 — CONFIRM: Jupiter quote depth holds 1% slippage on $10k, and spot must move >2% in 5 min with volume >1.5x median, else ignore.",
  "GATE 3 — ALERTS: max 3 alerts per asset per day, dedupe by mint+signal for 6h; critical (both gates pass) to phone push, routine to a daily digest.",
  "QUIET DAY: no flow, no move: one line, 'all quiet', at 21:00 UTC.",
  "VIOLENT DAY: 5 alerts in 1h pauses new alerts 30 min.",
  "A failed feed retries once, then logs and continues.",
];

const formula = segments.join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, formula, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // chmod is best-effort on filesystems that do not support it.
}
