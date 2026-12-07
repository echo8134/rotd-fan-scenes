// Build packs/book-1 (LevelDB) from src/adventure.json.
// CLASSIC_LEVEL may point at another copy of classic-level (e.g. Foundry's own).
import { mkdirSync, readFileSync, rmSync } from "node:fs";

const { ClassicLevel } = await import(process.env.CLASSIC_LEVEL ?? "classic-level");
const adventure = JSON.parse(readFileSync("src/adventure.json", "utf8"));
rmSync("packs/book-1", { recursive: true, force: true });
mkdirSync("packs", { recursive: true });
const db = new ClassicLevel("packs/book-1", { valueEncoding: "json" });
await db.put(`!adventures!${adventure._id}`, adventure);
await db.compactRange("\x00", "\xff");
await db.close();
console.log(`packs/book-1: ${adventure.name}, ${adventure.scenes.length} scenes`);
