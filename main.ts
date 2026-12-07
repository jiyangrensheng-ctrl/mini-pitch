// Hundred-Play Pitch Jam entry: writes the four-line game pitch to /output/entry.txt. Deterministic and offline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pitchLines = [
  "Name: Carry the Crew",
  "Hook: A co-op heist where the vault opens only when the one teammate who actually did the work shows up.",
  "Core loop: In the first 30 seconds you grab loot, dodge lasers, and drag your AFK partners to the getaway van.",
  "Why replay: Every run reassigns who is useless, which doors need carrying, and what the van is missing.",
];
const pitchOut = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(pitchOut, { recursive: true });
writeFileSync(join(pitchOut, "entry.txt"), pitchLines.join("\n") + "\n", "utf8");
