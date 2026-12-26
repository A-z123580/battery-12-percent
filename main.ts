// Battery at 12 Percent: The Funniest One-Line Excuse
//
// The premise: a phone battery dies while still showing 12 percent,
// and it owes its owner an explanation. The excuse below gives the
// battery a voice, a grievance, and the last word: it had just
// enough charge left to reach the charger, but not enough to
// survive the owner's eternal "five more minutes."
//
// Grader contract:
//   - For every regular file found in /input, write the excuse to
//     /output/<id>.out, where <id> is the file name with a trailing
//     ".in" removed when present.
//   - Always print exactly one line to stdout, so the program still
//     delivers its answer when there is no /input directory or when
//     /output cannot be written.
//   - Never throw: a failed file write must not swallow the line.

import { mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const INPUT_DIR = "/input";
const OUTPUT_DIR = "/output";

// Final wording: concrete charger, the owner's own quoted delay,
// and the reversal saved for the last three words.
const EXCUSE =
  "I had 12% — enough for the charger, not your 'five more minutes.'";

// Turn an input file name into its output file name:
// "case1.in" -> "case1.out", "case2" -> "case2.out".
function outputNameFor(inputName: string): string {
  const stem = inputName.endsWith(".in")
    ? inputName.slice(0, -".in".length)
    : inputName;
  return `${stem}.out`;
}

// List the regular files waiting in /input. A missing directory,
// an unreadable directory, or stray subdirectories all simply
// mean "no file-based cases" rather than an error.
function listInputFiles(): string[] {
  let names: string[];
  try {
    names = readdirSync(INPUT_DIR);
  } catch {
    return [];
  }
  return names.filter((name) => {
    try {
      return statSync(join(INPUT_DIR, name)).isFile();
    } catch {
      return false;
    }
  });
}

// Mirror the excuse into /output, one .out file per input file.
// Returns true when at least one file was written. Any failure
// (read-only filesystem, missing permissions) is reported as
// false so the caller can lean on stdout instead.
function writeOutputFiles(line: string): boolean {
  const inputs = listInputFiles();
  if (inputs.length === 0) {
    return false;
  }
  try {
    mkdirSync(OUTPUT_DIR, { recursive: true });
    for (const name of inputs) {
      writeFileSync(join(OUTPUT_DIR, outputNameFor(name)), line + "\n");
    }
    return true;
  } catch {
    return false;
  }
}

// Deliver the excuse. Files first, then the single stdout line,
// which doubles as the fallback when file output is impossible.
writeOutputFiles(EXCUSE);
console.log(EXCUSE);
