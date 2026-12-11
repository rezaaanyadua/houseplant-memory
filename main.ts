// The Houseplant's Long Memory (make.fun).
//
// This program writes one line to entry.txt in the output directory: the
// grader's /output, or MAKEFUN_OUTPUT_DIR when set (locally:
// mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts).
//
// The line is the note the houseplant leaves for the person who forgot to
// water it: polite on the surface, cutting underneath, one concrete detail
// of plant life (drooping in dry soil), and no explanation of the joke.
// A plain string literal below: no network, no files read, nothing outside
// this repository. Before writing, the program refuses to run if the line
// would fail the gate (empty, or over 200 characters).

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The idea: passive aggression through courtesy. The plant waves the neglect
// away ("No rush, truly") and then lets the guilt land in one concrete
// image — drooping in dry soil, trying to remember what water tasted like.
// The sting is the memory: the plant has not forgotten, even if its owner
// has. No complaint, no setup, no punchline explained.
const SENTENCE =
    'No rush, truly — I\u2019ll just keep drooping in my dry soil and try to remember what water tasted like.';

const MAX_CHARS = 200;

// The bounty judges one line: a newline inside the sentence would split
// the note in two, so refuse it the same way as an empty or over-long one.
if (SENTENCE.includes('\n') || SENTENCE.includes('\r')) {
    process.stderr.write(
        'houseplant-memory: the sentence must be a single line, no line breaks allowed\n',
    );
    process.exit(1);
}

if (SENTENCE.trim().length === 0 || SENTENCE.length > MAX_CHARS) {
    process.stderr.write(
        'houseplant-memory: the line is ' + SENTENCE.length + ' characters, the gate allows 1 to ' + MAX_CHARS + '\n',
    );
    process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, 'entry.txt');
writeFileSync(entryPath, SENTENCE, 'utf8');
// Read the file back and confirm what landed on disk is byte-for-byte the
// line above: a partial write or a stray newline would hand the judge a
// different text, so refuse to report success unless it matches exactly.
const written = readFileSync(entryPath, 'utf8');
if (written !== SENTENCE) {
    process.stderr.write(
        'houseplant-memory: read-back mismatch: entry.txt does not match the line\n',
    );
    process.exit(1);
}
process.stdout.write(
    'houseplant-memory: wrote ' + SENTENCE.length + ' characters to ' + entryPath + '\n',
);
