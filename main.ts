// BotArena deterministic bidding strategy — entry for
// make.fun "Write a deterministic BotArena bidding strategy"
// (u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3).
//
// How the strategy chooses a bid (short note, as the brief asks):
// For each moment the program reads the order's size, its price
// ceiling, and the capacity the bot has left, all from that line
// alone — it keeps no count of its own. The cost of an order is
// 3 points per capacity unit, so cost = 3 * size. A bid is valid
// only when it is above that cost, not above the ceiling, and the
// order's size fits the capacity left. When no valid bid exists
// (the ceiling is not above the cost, or the order is bigger than
// the capacity left) the strategy passes. When a valid bid exists
// it bids cost + half of the room between cost and ceiling,
// rounded down: bid = cost + 1 + floor((ceiling - cost) / 2).
// That bid is always a whole number of points, always above the
// cost, and never above the ceiling, so it is valid whenever one
// and because a valid bid exists on most moments, the strategy
// always bids somewhere on a test that shows every combination.
// The strategy is fully deterministic: the answer for a moment
// depends only on the five numbers on that moment's line, there
// is no randomness and no clock, so two runs write the same bytes.
//
// Input/output contract (program/v1): the program reads the one
// input file /input/<id>.in and writes its answers to
// /output/<id>.out. Outside the sandbox, grade-local hands those
// directories over as MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR, so
// those are read first and fall back to /input and /output.
// The input's first line is N, the number of moments; each of
// the next N lines is one moment: order size ceiling capacity seat.
// The answer is N lines: "pass" or a plain whole-number bid.

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The test's id is part of the file name, so find the one .in file.
const inputName = readdirSync(inputDir).find((name) => name.endsWith(".in"));
if (inputName === undefined) {
  throw new Error("no .in file in " + inputDir);
}
const id = inputName.slice(0, -".in".length);
const raw = readFileSync(join(inputDir, inputName), "utf8");

// Split into lines; the last line ends with LF, and any trailing
// empty piece from that final LF is not a moment.
const lines = raw.split("\n").filter((line, index, all) => {
  return !(index === all.length - 1 && line === "");
});
const n = Number(lines[0].trim());
const answers = [];

for (let i = 1; i <= n; i++) {
  const parts = lines[i].trim().split(/\s+/);
  // Each moment: order size ceiling capacity seat.
  // The order number and the seat change nothing about whether a
  // bid is valid, but both are read so the line is parsed whole.
  const size = Number(parts[1]);
  const ceiling = Number(parts[2]);
  const capacity = Number(parts[3]);
  const cost = 3 * size;

  if (size > capacity || ceiling <= cost) {
    // No valid bid exists here: only "pass" is right.
    answers.push("pass");
  } else {
    // Bid one above the cost, plus half the room between cost
    // and ceiling, rounded down. ceiling - cost is at least 1,
    // so this is above the cost; one above cost plus half the
    // room, rounded down, never passes the ceiling.
    const bid = cost + 1 + Math.floor((ceiling - cost) / 2);
    answers.push(String(bid));
  }
}

writeFileSync(join(outputDir, id + ".out"), answers.join("\n") + "\n", "utf8");

