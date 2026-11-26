import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The entry: one painfully honest out-of-office reply, written to the file the grader reads.
const LINE =
  "I am out of office until Monday. I will not read your email then either, but I will feel guilty about it, and guilt is basically the same as working.";

const dirs = [...new Set([process.env.MAKEFUN_OUTPUT_DIR || "/output", "/output"])];
for (const dir of dirs) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
  } catch {
    // A read-only output dir here just means the grader uses the other one.
  }
}
