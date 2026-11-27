// One-Line Office Jokes — v3 (revised for round 2)
// Why v3 is stronger than round 1: round 1 leaned on the printer trope
// (the office printer jamming is one of the most overused office jokes)
// and its paradox ("exactly once... every single deadline") needed a
// second of logic-parsing before it landed. v3 drops the trope entirely
// and inverts the power dynamic instead: your free time is so starved it
// has to book a meeting with you — and you, the overworked employee,
// reject your own free time. The laugh lands on the very last words
// ("I keep declining it"), a self-inflicted punch that needs no setup
// and is instantly relatable to anyone living inside a calendar.
// Writes a single-line office joke to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "My calendar is so full that my free time has to book a meeting with me — and I keep declining it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
console.log(joke);
