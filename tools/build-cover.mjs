/**
 * Builds assets/setup-cover.svg: the background of the module's card on Foundry's Setup screen
 * ("media" in module.json). It shows every default dice face, read from assets/dice/default/,
 * so run `npm run build:faces` first.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PALETTES, DEFAULT_PALETTE } from "../scripts/palettes.js";

const ASSETS = join(dirname(fileURLToPath(import.meta.url)), "..", "assets");

// Same proportions as the card (about 370 x 200).
const WIDTH = 1480;
const HEIGHT = 800;
const TILE = 216;
const GAP = 24;
const LEFT = (WIDTH - 6 * TILE - 5 * GAP) / 2;
const TOP = (HEIGHT - 3 * TILE - 2 * GAP) / 2;
const INSET = 12;

let dice = "";
["base", "skill", "gear"].forEach((type, row) => {
  for (let value = 1; value <= 6; value++) {
    const x = LEFT + (value - 1) * (TILE + GAP);
    const y = TOP + row * (TILE + GAP);
    const size = TILE - 2 * INSET;
    const face = readFileSync(join(ASSETS, "dice", DEFAULT_PALETTE, `${type}-${value}.svg`), "utf8").trim()
      .replace('width="512" height="512"', `x="${x + INSET}" y="${y + INSET}" width="${size}" height="${size}"`);
    // The gear dice are almost as dark as the background, so they get an outline.
    const edge = type === "gear" ? ' stroke="#4a4a52" stroke-width="3"' : "";
    dice += `<rect x="${x}" y="${y}" width="${TILE}" height="${TILE}" rx="35" fill="${PALETTES[DEFAULT_PALETTE][type].body}"${edge}/>${face}`;
  }
});

const output = join(ASSETS, "setup-cover.svg");
writeFileSync(output, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}"><rect width="${WIDTH}" height="${HEIGHT}" fill="#18181c"/>${dice}</svg>\n`);
console.log(`Wrote ${output}`);
