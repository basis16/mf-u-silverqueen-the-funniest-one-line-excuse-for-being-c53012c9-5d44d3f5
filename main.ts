import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry I'm late — my toddler hid my keys in the toilet, then applauded while I fished them out with kitchen tongs.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
