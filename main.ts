// Funniest Robot Vacuum Dating Bio — main.ts
// Writes one dating-app bio, as a robot vacuum cleaner would post it,
// to /output/entry.txt. Gate: UTF-8 text, 1-160 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const bio =
  "I bump into walls, eat your socks, and get stuck under the couch — but I'll never leave a crumb of you behind.";

// The gate refuses anything outside 1-160 characters, so fail loudly here
// instead of shipping an invalid entry.
if (bio.length < 1 || bio.length > 160) {
  throw new Error(`Bio is ${bio.length} chars, outside the 1-160 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bio, "utf8");
console.log(`Wrote ${bio.length} chars to /output/entry.txt`);
