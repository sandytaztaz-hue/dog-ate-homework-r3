import { mkdirSync, writeFileSync } from "node:fs";

// One-line homework excuse: the Wi-Fi password held the household together.
const line = "I ate the homework because it tasted like the Wi-Fi password, and honestly, the Wi-Fi password was the only thing holding this household together.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
