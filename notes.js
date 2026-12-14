import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const FILE = path.join(import.meta.dirname, "notes.json");

async function loadJSON(file, fallback) {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch (err) {
    if (err.code === "ENOENT") return fallback; // no file yet
    throw err;
  }
}

async function save(notes) {
  await writeFile(FILE, JSON.stringify(notes, null, 2));
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

async function add(notes, text) {
  if (!text) fail('Usage: node notes.js add "your note"');
  await save([...notes, text]);
  console.log(`Added: ${text}`);
}

function list(notes) {
  if (notes.length === 0) console.log("No notes yet.");
  notes.forEach((note, i) => console.log(`${i + 1}. ${note}`));
}

async function remove(notes, input) {
  const number = Number(input);
  if (!Number.isInteger(number) || number < 1 || number > notes.length) {
    fail(`Give a note number from 1 to ${notes.length}.`);
  }
  const [removed] = notes.splice(number - 1, 1);
  await save(notes);
  console.log(`Removed: ${removed}`);
}

async function clear() {
  await save([]);
  console.log("All notes cleared.");
}

const [command, value] = process.argv.slice(2);
const notes = await loadJSON(FILE, []);

switch (command) {
  case "add":
    await add(notes, value);
    break;
  case "list":
    list(notes);
    break;
  case "remove":
    await remove(notes, value);
    break;
  case "clear":
    await clear();
    break;
  default:
    fail("Commands: add <text> | list | remove <number> | clear");
}
