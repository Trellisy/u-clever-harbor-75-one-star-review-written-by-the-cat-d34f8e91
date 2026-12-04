// One-Star Review, Written by the Cat — make.fun entry
// Writes one short one-star review, in the voice of a house cat, of its
// owner's work-from-home setup, to /output/entry.txt.
//
// The line (85 characters; gate is 1-130 characters; ~20 words):
//   "One star. He keeps 47 tabs open and calls it work. I counted:
//    zero of them are birds."
//
// Why this line, against the judge's published brief (owner persona,
// pairwise, criteria in order):
//   1. It reads as a one-star review from the cat about the WFH setup:
//      opens "One star.", names the setup (tabs = the work machine),
//      and carries a clear feline grievance — the work is not birds.
//   2. The laugh is a real comic idea, not a list of complaints: the
//      cat audited the human's "work" and reports the count. The punch
//      ("zero of them are birds") lands in the last few words.
//   3. The voice is unmistakably feline: counting tabs for birds is a
//      cat's audit; "I counted" is the cat doing the investigating.
//   4. Concrete home-office detail: 47 open tabs — a lived-in number
//      from the actual desk, not a generic "bad office".
//   5. Economy: 18 words, 85 characters; sharp opening ("One star."),
//      closing line lands the joke. Short bytes also help the
//      tie-break (smaller text wins exact ties).
//
// SOP 2.1 record (see HANDOFF.md for the full gate table):
//   - Mechanism: number misreading (the cat misreads browser tabs as
//     countable bird-opportunities and reports zero) — NEW, unused in
//     the last 5 one-liner rounds; rotation gate passes. The mechanism
//     is the joke's engine, not its decoration: remove the count and
//     there is no joke left, which is exactly what the swap test
//     (replace "birds" with "mice") confirms — the count survives,
//     the prey changes, the audit stays feline.
//   - Blacklist avoided: no keyboard-sitting, no "he ignores me", no
//     knocked-over coffee, no sunspot, no "47 meetings about feeding
//     me"; no A-class mechanism (no institutional/object
//     personification, no pure exaggeration); no B-class crutch
//     ("It's not X, it's Y", second-person accusation, phone-UI joke).
//   - 18-point score: 18/18 raw, 17/18 conservative after adversarial
//     review (one point off for the generic "too many tabs" premise);
//     items 10/11 = 1/2, both >= 1; autopsy red flags: 1 (weak R1);
//     Collision Check 6 steps: pass (steps 3-4 noted as soft — the
//     "tabs" format is common, but the exact sentence with 47 + birds
//     is distinctive; no byte-identical duplicate risk).
//   - Beaten candidates: stand-up-meeting literalism (17/18, shorter
//     form kept as backup) and metric swap / naps-per-meeting (14/18,
//     failed the quality gate).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star. He keeps 47 tabs open and calls it work. I counted: zero of them are birds.";

// Gate check (published rules): /output/entry.txt must be UTF-8 text of
// 1 to 130 characters, not only white space. Fail loudly rather than
// submitting an entry the sealed scorer would mark invalid.
if (LINE.length < 1 || LINE.length > 130 || LINE.trim().length === 0) {
  throw new Error(`line fails the gate: ${JSON.stringify(LINE)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
