// Battery at 12 Percent — funniest one-line excuse from a phone battery
// that died at 12%.
//
// 构思 (conception):
//   The joke needs three things in under 140 characters: a concrete
//   picture, a reversal, and a reason it happened at 12% rather than 0%.
//   So the battery confesses it never died at all — it faked its death.
//   The motive is the visual gag: the owner was using the phone's own
//   flashlight to search under the couch for the phone itself. A battery
//   quitting at 12% makes no sense as exhaustion, but perfect sense as
//   an escape: it still had enough charge to run, just not enough
//   patience to stay. The excuse is told in first person so the battery
//   sounds like a put-upon employee clocking out early.
//
// Robustness contract:
//   - For every regular file in /input, write /output/<name minus ".in">.out
//     containing the same one line.
//   - Always print exactly one line to stdout, even if /input is missing,
//     /output cannot be created, or individual files fail.
//   - No failure may crash the program or add extra output, so every
//     filesystem step is individually guarded and errors stay silent.

import { mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I didn't die at 12%—I faked it after you used my flashlight to search for me under the couch, asking my glowing face, 'Where IS it?'";

function copyLineToOutputs(): void {
  let names: string[];
  try {
    names = readdirSync("/input");
  } catch {
    return; // No readable /input: nothing to write, still print the line.
  }

  try {
    mkdirSync("/output", { recursive: true });
  } catch {
    return; // Cannot create /output: give up on files, keep stdout clean.
  }

  for (const name of names) {
    try {
      // Only regular files get an output; directories, sockets, broken
      // symlinks, etc. are skipped. statSync follows symlinks, so a link
      // to a regular file counts, and a dangling link just throws here.
      if (!statSync(join("/input", name)).isFile()) continue;

      // Strip a trailing ".in" (but never strip the whole name away),
      // then append ".out": "a.in" -> "a.out", "notes" -> "notes.out".
      const base =
        name.endsWith(".in") && name.length > 3 ? name.slice(0, -3) : name;
      writeFileSync(join("/output", `${base}.out`), LINE + "\n");
    } catch {
      // One bad file must not stop the rest or pollute stdout.
      continue;
    }
  }
}

copyLineToOutputs();
console.log(LINE);
