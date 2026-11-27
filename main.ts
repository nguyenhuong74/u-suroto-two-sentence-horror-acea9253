// Two-Sentence Horror — make.fun entry
// Writes one original two-sentence horror story to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const STORY =
  "After Dad's funeral, Mum kept setting his place at dinner, saying she needed time to get used to the empty chair. Last night his plate came back empty, and the chair was still warm.";

function countSentences(text: string): number {
  // Count terminal punctuation marks; the story must end with one and
  // contain exactly two, so abbreviations or decimals cannot sneak in.
  const terminals = text.match(/[.!?]/g) ?? [];
  if (!/[.!?]$/.test(text.trim())) throw new Error("Story must end with terminal punctuation.");
  return terminals.length;
}

const chars = [...STORY].length;
const sentences = countSentences(STORY);

if (STORY.trim().length === 0) throw new Error("Story is empty.");
if (chars < 1 || chars > 400) throw new Error(`Story must be 1-400 characters, got ${chars}.`);
if (sentences !== 2) throw new Error(`Story must be exactly 2 sentences, got ${sentences}.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY + "\n", "utf8");

console.log(`Wrote /output/entry.txt (${chars} characters, ${sentences} sentences).`);
console.log(STORY);
