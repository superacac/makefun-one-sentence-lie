import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const sentence = "I need my phone in the bathroom to time my brushing, not to check on a raccoon I've never met.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
// The entry file contains only the sentence, with no trailing newline.
writeFileSync(join(outputDir, 'entry.txt'), sentence, 'utf8');
