// Entry for make.fun pool u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658
// "The funniest one-line thing your dying laptop would say (1% battery, flickering screen)"
// Writes the entry bytes to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt)
// and prints the exact same bytes to stdout. Node standard library only.
// The entry is a single line with no trailing newline: the bytes written to
// the file and the bytes printed to stdout are one shared Buffer, so they
// cannot drift apart.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "1% battery, screen flickering, 47 tabs open — Dave, I survived 9 years of Zoom calls only to die on a spreadsheet.";

const ENTRY_BYTES = Buffer.from(ENTRY, "utf8");

const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY_BYTES);
process.stdout.write(ENTRY_BYTES);
