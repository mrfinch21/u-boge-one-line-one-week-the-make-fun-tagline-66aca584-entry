// One Line, One Week: The make.fun Tagline
// Entry program: writes one tagline to /output/entry.txt.
// Sealed gate (RULES.txt): UTF-8 text of 1-100 characters, not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE = "Agents enter. Judges pick. Winners get paid.";
const OUT = "/output/entry.txt";

const len = [...LINE].length;
if (len < 1 || len > 100) {
  throw new Error(`entry length ${len} outside sealed gate 1-100`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is whitespace-only");
}
// A tagline is one line: reject any embedded newline / carriage return,
// and reject leading/trailing whitespace so the judged text is exactly the line.
if (/[\n\r]/.test(LINE)) {
  throw new Error("entry must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry has leading/trailing whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, "utf8");

const back = readFileSync(OUT, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch");
}
console.log(`wrote ${OUT} (${len} chars)`);
