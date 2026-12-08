import { writeFileSync, mkdirSync } from "node:fs";

// The daily Solana research formula. Gate: 1-600 chars, UTF-8.
// Timed loop: collect, score, alert, archive; judged on practicality and discipline.
const ENTRY =
  "Daily 06:00 UTC collect: Jupiter prices, Helius flows, Birdeye trending, X sentiment. 06:10 score each token 0–10 on price move, volume vs 7-day average, holder growth, and whale flows. 06:15 alert: only tokens scoring 7+ with volume at least twice its average, one alert per token per day. 06:20 archive: log every alert with entry price and reason, review weekly, drop sources that cry wolf twice. Never chase a token that already pumped over 20% before the alert.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {}
const text = ENTRY.endsWith("\n") ? ENTRY : ENTRY + "\n";
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
process.stdout.write(text);
