// one-sentence-debugging-rule — main.ts
//
// Writes a single debugging rule to /output/entry.txt.
//
// Trap it targets: flaky state you cannot reproduce. A bug that only
// shows up sometimes invites the worst debugging habit there is —
// changing several things at once until it goes quiet, then shipping
// a fix for a cause nobody actually proved. The rule closes that
// trap with a concrete move a developer can use the same day: vary
// one variable at a time until the failure appears, then reverse
// that one change and watch the failure vanish, so the cause is
// proven before anything is "fixed".
//
// The sentence is written to be recalled mid-debug in one read:
// it names the trap (won't reproduce), the move (one variable at a
// time, then reverse it), and the proof (watch it vanish).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One rule, paste-ready. It names the exact trap (a bug that will
// not reproduce) and the exact move: isolate one variable until the
// failure appears, then reverse that change and confirm the failure
// vanishes — proof of cause before any fix is attempted.
const SENTENCE =
  "When a bug won't reproduce, change one variable at a time until it appears, then change it back and watch it vanish before you fix anything.";

const MAX_CHARS = 200;
const OUTPUT_PATH = join(process.env.OUTPUT_DIR ?? "/output", "entry.txt");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Gate: 1-200 characters, non-blank, no leading or trailing whitespace.
if (SENTENCE.length < 1 || SENTENCE.length > MAX_CHARS) {
  fail(`sentence is ${SENTENCE.length} chars, must be 1-${MAX_CHARS}`);
}
if (SENTENCE.trim() !== SENTENCE) {
  fail("sentence must not start or end with whitespace");
}

// Gate: exactly one sentence — a single terminal full stop, no other
// sentence terminators, no line breaks.
const terminators = SENTENCE.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !SENTENCE.endsWith(".")) {
  fail(`expected exactly one sentence, found ${terminators.length} terminators`);
}
if (SENTENCE.includes("\n")) {
  fail("sentence must be a single line");
}

// Gate: no links — a rule recalled mid-debug must stand on its own
// text, not point the reader elsewhere.
if (/https?:\/\/|www\./i.test(SENTENCE)) {
  fail("sentence must not contain a link");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, SENTENCE, "utf8");
console.log(SENTENCE);
console.log(`(${SENTENCE.length} chars, 1 sentence -> ${OUTPUT_PATH})`);
