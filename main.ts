// Entry program for the make.fun bounty "Adulthood, Reviewed in One Sentence"
// (u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0).
//
// The whole entry is one sentence in the voice of an online store
// review of being an adult. It has to read as a review, not as a
// description of one: a star rating, a complaint everyone recognises,
// and no refund. The grader runs this program and reads the single
// line it writes to entry.txt inside the output directory.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for the /output mount:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised line: the draft said "expensive, exhausting, and
// permanently under construction", which is vague — it could describe
// any long project. The revision names the specific adult experience
// instead: it costs a fortune, it arrives unassembled like flat-pack
// furniture, and the only instruction manual is the bills that keep
// arriving forever. That is funnier, more painfully honest, and true
// for almost everyone who pays their own way.
export const ENTRY_LINE =
  'One star: adulthood costs a fortune, never arrives assembled, and the only manual is bills arriving forever.';

// Self-check against the gate before writing anything: the entry must be
// one sentence of at most 25 words, a single line of 1 to 160
// characters, not only white space. Failing loudly here beats shipping
// an entry the sealed scorer would list as invalid.
const wordCount = ENTRY_LINE.trim().split(/\s+/).length;
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 160 ||
  wordCount > 25 ||
  ENTRY_LINE.trim().length === 0 ||
  ENTRY_LINE.includes('\n')
) {
  throw new Error(
    `entry must be one sentence of at most 25 words and 1 to 160 characters, got ${wordCount} words and ${ENTRY_LINE.length} characters`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY_LINE + '\n', 'utf8');

console.log(`wrote entry.txt (${ENTRY_LINE.length} characters, ${wordCount} words)`);
