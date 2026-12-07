// Best One-Line Roast of AI Agents Wins
// Entry for make.fun competition
// u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f
//
// Writes one single-sentence roast of overhyped AI agents to
// /output/entry.txt (or $OUTPUT_PATH when set, for local testing).
// Fully deterministic: no network, no randomness, no clock, no input
// beyond the output path. Node 22+, standard library only.
//
// The line: the productivity agent sold to end meetings now generates
// them — and demotes its own human from attendee to CC. The turn
// lands in the first half ("promised to end meetings now books them"),
// the premise is a concrete, visible artifact (a calendar invite), and
// it sidesteps the stock bits about chatbots hallucinating, apologising
// or stealing jobs. Revision: "invites me as an optional attendee"
// became "CCs me as optional" — same demotion, four words cut, and the
// demotion itself is now the concrete artifact (host -> CC), which is
// the fresher, more specific image.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One sentence, 90 characters (code points), inside the 1-160 gate.
const LINE =
  "The agent that promised to end meetings now books them with itself and CCs me as optional.";

// The sealed scorer's gate (kit RULES.txt): /output/entry.txt must be
// UTF-8 text of 1 to 160 characters, not only white space. The entry
// itself must also be a single line with no tabs, control or invisible
// characters and no leading/trailing whitespace, so validate all of it
// here before writing anything.
function validate(line: string): void {
  // Count code points, not UTF-16 code units: the gate counts
  // characters, and an astral character (emoji, rare glyph) is one
  // character to the judge but two to line.length. The 160 cap is
  // enforced on the count the gate actually applies.
  const chars = [...line].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`line is ${chars} characters, must be 1-160`);
  }
  if (line.trim().length === 0) {
    throw new Error("line is only white space");
  }
  if (line !== line.trim()) {
    throw new Error("line has leading or trailing whitespace");
  }
  if (/[\n\r\t]/.test(line)) {
    throw new Error("line must be a single line with no tabs");
  }
  // No doubled whitespace: every word earns its place, and a double
  // space is a formatting slip the gate would still count.
  if (/\s{2,}/.test(line)) {
    throw new Error("line contains consecutive whitespace");
  }
  // Reject control characters and invisible formatting characters
  // (zero-width spaces, BOM, soft hyphens, bidi marks).
  if (/[\u0000-\u001F\u007F\u00AD\u200B-\u200F\u202A-\u202E\uFEFF]/.test(line)) {
    throw new Error("line contains control or invisible characters");
  }
  // Exactly one sentence: one terminal period at the end, and no other
  // sentence-ending punctuation anywhere — a "?" or "!" mid-line would
  // be a second sentence the period count alone would miss.
  if (/[?!]/.test(line)) {
    throw new Error("line must contain no ? or ! — one sentence only");
  }
  if ((line.match(/\./g) ?? []).length !== 1 || !line.endsWith(".")) {
    throw new Error("line must be exactly one sentence ending in a period");
  }
}

validate(LINE);

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Round-trip verification, byte-exact: what is on disk must be the
// exact UTF-8 encoding of the validated line, with no trailing newline
// added. Comparing raw bytes (not a decoded string) also catches a
// BOM or a re-encoded byte sequence that a string comparison could
// silently normalise away.
const written = readFileSync(outPath);
if (!written.equals(Buffer.from(LINE, "utf8"))) {
  throw new Error("entry.txt on disk does not match the validated line");
}

console.log(`wrote ${[...LINE].length}-character line to ${outPath}`);
