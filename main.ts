// Battery at 12%: the funniest one-line excuse.
//
// Conception notes (written for this version):
// - The joke is told by the battery itself, in first person, because a
//   confession sounds funnier than an explanation from the phone owner.
// - The setup borrows a very specific, recognisable scene: using the
//   phone flashlight at night to hunt for a charger.
// - The twist is that the charger was in the owner's other hand all
//   along, so the battery did not "run out" at 12% -- it quit in
//   protest. That reversal turns a hardware complaint into a tiny
//   workplace resignation, which is the comic engine of the line.
// - The line is kept well under 140 characters so it reads as one
//   punchy breath, with no second sentence to dilute the punchline.
//
// Program contract:
// - Print exactly one line to stdout: the excuse below.
// - If /input contains regular files, mirror that same line into
//   /output/<name without a trailing ".in">.out for each such file.
// - Any filesystem failure is swallowed silently: no crash, and no
//   extra output on stdout or stderr from the mirroring logic.

import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I didn't die at 12% — I quit after you used my flashlight at 2 a.m. to hunt for the charger in your other hand.";

const line = excuse + "\n";

// The one and only stdout output.
process.stdout.write(line);

// Best-effort mirroring for the file-based contract. Everything here
// is wrapped so that a missing /input, an unwritable /output, or any
// other filesystem problem can never disturb the single printed line.
try {
  const entries = readdirSync("/input", { withFileTypes: true });
  const regularFiles = entries.filter((entry) => entry.isFile());

  if (regularFiles.length > 0) {
    try {
      mkdirSync("/output", { recursive: true });
    } catch {
      // If the directory cannot be created, the writes below will
      // fail individually and be ignored; nothing else to do here.
    }

    for (const entry of regularFiles) {
      const base = entry.name.endsWith(".in")
        ? entry.name.slice(0, -".in".length)
        : entry.name;
      try {
        writeFileSync(join("/output", `${base}.out`), line, "utf8");
      } catch {
        // Ignore this file and keep going with any others.
      }
    }
  }
} catch {
  // No readable /input directory: the stdout line above is the
  // complete result, so finish quietly.
}
