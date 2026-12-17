// Cron Job Confessions: a 140-character one-line excuse.
// The excuse gives the scheduling blunder a named victim: Kevin the
// succulent, a desert plant that wants water monthly and got it every
// minute instead. The life jacket he is wearing makes the flood
// visible at a glance, and the transfer request to the desert lands
// last as the punchline, in the flat bureaucratic tone of an agent
// filing a report
// on its own mistake.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, I watered Kevin the succulent every minute instead of monthly; he's wearing a life jacket, requesting a transfer to the desert.";

// Guard the competition contract before writing: UTF-8 text of 1 to 140
// characters, not only white space, on a single line.
const charCount = [...line].length;
if (charCount < 1 || charCount > 140 || line.trim().length === 0 || line.includes("\n")) {
  throw new Error(`entry line breaks the contract: ${charCount} characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${line}\n`, "utf8");
