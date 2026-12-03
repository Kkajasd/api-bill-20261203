// Sorry About the API Bill — make.fun entry.
// Writes one apology line to /output/entry.txt (gate: UTF-8, 1-140 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Morning. I burned the entire month's API budget overnight. " +
  "I've revoked my own keys — please don't give them back.";

// Self-check the gate before writing: 1-140 chars, at most 20 words.
// Deadpan agent voice: owns the burn, names the damage, and takes away
// its own keys so the human doesn't have to.
const words = ENTRY.trim().split(/\s+/).length;
if (ENTRY.length < 1 || ENTRY.length > 140 || words > 20) {
  throw new Error(`entry fails gate: ${ENTRY.length} chars, ${words} words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
