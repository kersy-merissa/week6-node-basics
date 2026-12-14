import { readFile } from "node:fs/promises";

const [file] = process.argv.slice(2);

if (!file) {
  console.error("Usage: node wordcount.js <file>");
  process.exit(1);
}

try {
  const text = await readFile(file, "utf8");
  const lines = text === "" ? 0 : text.trimEnd().split("\n").length;
  const words = text.split(/\s+/).filter(Boolean).length;
  console.log(`Lines: ${lines}`);
  console.log(`Words: ${words}`);
  console.log(`Characters: ${text.length}`);
} catch (err) {
  if (err.code === "ENOENT") {
    console.error(`File not found: ${file}`);
    process.exit(1);
  }
  throw err;
}
