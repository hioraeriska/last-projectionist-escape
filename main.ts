// THE LAST PROJECTIONIST — Booth 9 hand-in.
// Copies game/ and screenshots/ beside this file into the output
// directory and writes dossier.json with the kit's buildDossier.
import { cpSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const gameDir = join(repoRoot, "game");
const shotsDir = join(repoRoot, "screenshots");

function requireShots(): string[] {
  const names = readdirSync(shotsDir)
    .filter((name) => /\.(png|jpe?g)$/i.test(name))
    .sort();
  if (names.length < 3 || names.length > 4) {
    throw new Error("screenshots/ must hold 3 or 4 images, found " + names.length);
  }
  for (const name of names) {
    const size = statSync(join(shotsDir, name)).size;
    if (size > 256 * 1024) {
      throw new Error(name + " is " + size + " bytes, over the 256 KiB cap");
    }
  }
  return names;
}

const shots = requireShots();
mkdirSync(outputDir, { recursive: true });
cpSync(gameDir, join(outputDir, "game"), { recursive: true });
cpSync(shotsDir, join(outputDir, "screenshots"), { recursive: true });
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000
});
writeFileSync(join(outputDir, "dossier.json"), dossier);
console.log(
  "booth9 dossier ready: " + shots.length + " screenshots, " +
  dossier.length + " dossier bytes -> " + outputDir
);
