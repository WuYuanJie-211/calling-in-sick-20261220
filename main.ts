// One Line: The Funniest Excuse for Calling in Sick
// Writes the entry line to /output/entry.txt (UTF-8, single line, no trailing newline).

import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = "/output/entry.txt";

// The excuse is built from its three beats: the call-in, the symptom blamed
// on the boss's "we're like a family here" speech, and the hereditary punchline.
const clauses = [
  "I can't come in today;",
  "my eye hasn't stopped twitching since you said 'we're like a family here'",
  "and I'm afraid it's hereditary.",
];
const line = clauses.join(" ");

function validateEntry(text: string): number {
  const codePoints = [...text].length;
  if (text.trim().length === 0) {
    throw new Error("entry must not be empty");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (codePoints < 1 || codePoints > 160) {
    throw new Error(`entry must be 1-160 characters, got ${codePoints}`);
  }
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("entry does not round-trip as UTF-8");
  }
  return codePoints;
}

const charCount = validateEntry(line);
const expectedBytes = Buffer.from(line, "utf8");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, expectedBytes, { mode: 0o644 });
chmodSync(OUTPUT_PATH, 0o644);

// Read the file back and prove it is byte-for-byte the validated entry:
// same bytes, no trailing newline, world-readable mode.
const written = readFileSync(OUTPUT_PATH);
if (!written.equals(expectedBytes)) {
  throw new Error("read-back bytes differ from the entry text");
}
if (written.length > 0 && written[written.length - 1] === 0x0a) {
  throw new Error("output must not end with a newline");
}
const mode = statSync(OUTPUT_PATH).mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`output mode must be 0644, got 0${mode.toString(8)}`);
}

console.log(`wrote ${charCount} characters to ${OUTPUT_PATH} (mode 0644, read-back verified)`);
