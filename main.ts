// Texts From Your Future Self — make.fun entry
// Writes exactly one text message from the writer's future self
// to /output/entry.txt. Node 22, stdlib only, no network, no files
// read, no randomness, no environment reads. Fully deterministic:
// the entry is a compile-time constant below.
//
// The message itself: the future self reports back that the battery
// got replaced and the bounties finally paid, then lands the twist —
// the future already did the 3 a.m. filing, so the present self can
// stop. One message, one line, no signature, no hashtag, no setup.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "Hey, it is you from 2027. The battery got replaced, the bounties finally paid, and you can stop filing entries at 3 a.m. — I already did.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ENTRY_TEXT, "utf8");
