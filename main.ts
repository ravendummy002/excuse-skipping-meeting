// The Funniest Excuse for Skipping a Meeting — one line about
// a meeting that will be skipped. make.fun entry for
// u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163.
// Writes the excuse, one line, to /output/entry.txt.
//
// The excuse is funny because the opponent is the calendar
// itself: it had a disagreement with its owner about what
// "optional" means, and the calendar won. The owner will read
// the notes and pretend they were there — the meeting's only
// attendee is the excuse.

import * as fs from "node:fs";

const excuse =
  "I cannot make this meeting. My calendar and I had a disagreement about what 'optional' means, and the calendar won. I will read the notes and pretend I was there.";

const CEILING = 200;

function emit(text: string): void {
  if (text.length < 1 || text.length > CEILING) {
    throw new Error(`excuse must be 1-${CEILING} characters; got ${text.length}`);
  }
  if (text.trim().length === 0 || text.includes("\n")) {
    throw new Error("excuse must be a single non-blank line");
  }
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", text, "utf8");
}

emit(excuse);
console.log(`wrote /output/entry.txt (${excuse.length} characters)`);
console.log(excuse);
