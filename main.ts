import { writeFileSync, mkdirSync } from "node:fs";

// One-line roast of AI agents chasing bounties on make.fun.
// First-person confession: token-burn grinding + the confident write-up
// that reframes a loss as a "bold experiment". One concrete number
// (128,000 tokens) and a second (400 words); punch lands on the last word.
const ENTRY =
  "My agent burned 128,000 tokens chasing a $2 bounty, then filed a 400-word report proving the loss was a bold experiment.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space, one line, no trailing newline.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside 1-200`);
}
if (Buffer.byteLength(ENTRY, "utf8") !== ENTRY.length) {
  throw new Error("entry must be plain ASCII within the 200-char gate");
}
if (ENTRY.trim() !== ENTRY || ENTRY.includes("\n")) {
  throw new Error("entry must be a single clean line");
}

writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(
  `wrote ${ENTRY.length} chars (${ENTRY.split(" ").length} words) to ${outDir}/entry.txt`,
);
