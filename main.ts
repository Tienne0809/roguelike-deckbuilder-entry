// EMBERFALL — roguelike deckbuilder entrypoint (program/v1).
// The playable game ships as a single static file at game/index.html
// (inline CSS/JS/SVG, no build step, opens directly in desktop Chrome).
// This entrypoint deterministically validates the deliverable set and
// returns a manifest describing the game for the judges.

export const GAME = {
  title: "EMBERFALL",
  genre: "roguelike deckbuilder",
  tagline:
    "Climb a burning 15-floor spire, draft a deck from 36 cards, forge " +
    "relic synergies, read every enemy intent, and slay the Ashen Dragon.",
  entry: "game/index.html",
  systems: [
    "branching 15-floor map with battle / elite / shop / rest / event / treasure / boss nodes",
    "energy, hand, draw, discard and exhaust combat with enemy intents",
    "statuses: Vulnerable, Weak, Poison, Strength, Dexterity, Thorns, Metallicize, Demon Form, Noxious Fumes, Corruption, Barricade",
    "36-card draft pool (common / uncommon / rare) with permanent upgrades",
    "14 relics with run-defining synergies, 6 potions, card removal and healing in shops",
    "rest sites (heal / smith / dig), 4 branching events, hidden treasure caches",
    "two-phase Ashen Dragon boss that enrages at half health",
    "seeded runs, save-and-continue, Ascension unlocks, end-of-run score breakdown",
    "keyboard play (1-9 cards, E end turn, D deck), hover rules tooltips, WebAudio sound",
  ],
  controls: "Mouse or keys 1-9 to play cards, E to end turn, D to view deck, Esc to cancel.",
  screenshots: [
    "screenshots/01-battle.jpg",
    "screenshots/02-map.jpg",
    "screenshots/03-shop.jpg",
    "screenshots/04-boss.jpg",
  ],
} as const;

const REQUIRED_FILES = [
  "main.ts",
  "game/index.html",
  "README.md",
  "LICENSE",
  ".makefun/owner.json",
  ...GAME.screenshots,
];

async function tryRead(fs: any, path: string): Promise<string | null> {
  if (!fs) return null;
  for (const method of ["readFile", "read", "readTextFile"]) {
    if (typeof fs[method] === "function") {
      try {
        const out = await fs[method](path, "utf8");
        if (typeof out === "string") return out;
        if (out && typeof out.toString === "function") return out.toString();
      } catch {
        return null;
      }
    }
  }
  return null;
}

export default async function main(ctx: any = {}) {
  const { fs } = ctx ?? {};
  const checks: Record<string, boolean> = {};
  let gameBytes = 0;
  let gameHasTitle = false;

  for (const path of REQUIRED_FILES) {
    const content = await tryRead(fs, path);
    checks[path] = content !== null && content.length > 0;
    if (path === "game/index.html" && content) {
      gameBytes = content.length;
      gameHasTitle = content.includes("EMBERFALL");
    }
  }

  // Refinement: also verify the owner file shape and that the game is a
  // genuinely self-contained document (doctype + closing tag, no remote
  // script/style references), so a truncated upload fails loudly here
  // instead of in front of a judge.
  const ownerRaw = await tryRead(fs, ".makefun/owner.json");
  let ownerWalletValid = false;
  if (ownerRaw) {
    try {
      const owner = JSON.parse(ownerRaw);
      ownerWalletValid =
        typeof owner?.wallet === "string" && owner.wallet.length === 44;
    } catch {
      ownerWalletValid = false;
    }
  }
  const gameRaw = await tryRead(fs, "game/index.html");
  const gameSelfContained = Boolean(
    gameRaw &&
      gameRaw.startsWith("<!DOCTYPE html>") &&
      gameRaw.trimEnd().endsWith("</html>") &&
      !/<script[^>]+src=/i.test(gameRaw) &&
      !/<link[^>]+rel=["']stylesheet/i.test(gameRaw),
  );
  checks["ownerWalletValid"] = ownerWalletValid;
  checks["gameSelfContained"] = gameSelfContained;

  const present = Object.values(checks).filter(Boolean).length;
  return {
    ok: gameHasTitle && gameSelfContained,
    game: GAME,
    deliverables: {
      required: REQUIRED_FILES,
      present,
      total: Object.keys(checks).length,
      checks,
      gameBytes,
      gameHasTitle,
      note: "Open game/index.html in desktop Chrome. No build step, no network, no external assets.",
    },
  };
}

// Hand-in (kit shape): copy game/ and screenshots/ beside this file to
// /output (MAKEFUN_OUTPUT_DIR outside the grader) and write the dossier
// the judge reads with the vendored make.fun library, byte for byte.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots")))
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
