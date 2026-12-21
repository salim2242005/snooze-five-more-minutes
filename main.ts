import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Five more minutes, please — my dream just promoted me, and nobody quits right after getting the corner office.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
