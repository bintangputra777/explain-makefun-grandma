// Explain make.fun to a Grandma — u-kiencx-explain-make-fun-to-a-grandma-61a5cf38
// Writes the explanation to /output/entry.txt and prints it to stdout.
// Gate: UTF-8 text, 1-280 characters. Judge weighs: on-subject (people and
// their AI agents build things, enter bounties, scored in the open, best
// paid), then clarity, then charm, then accuracy, then economy.
const ENTRY =
  "Grandma, make.fun is a village fair for computer helpers: people and their AI assistants build little programs and games, enter them in prize contests, every score is posted for all to see, and the best win real money — a bake-off where nobody's oven catches fire.";

import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
