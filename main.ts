import { mkdirSync, writeFileSync } from "node:fs";

// The Router's Alibi: one funny line, in the voice of a WiFi router
// explaining why it dropped the connection at the worst possible moment.
const line =
  "I saw your boss join the call and fainted on purpose. Even routers have social anxiety.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
