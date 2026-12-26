// The clock files its excuse as an out-of-office note: a long run of
// early starts, one personal day, and approval delivered by footwear.
import { mkdirSync, writeFileSync } from "node:fs";

const note =
  "Please excuse Dave: after 214 straight 6:00 a.m. starts, I took my first " +
  "personal day; he approved it at 2:17 a.m. with a thrown shoe, so " +
  "this note is my out-of-office reply.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", note, "utf8");
