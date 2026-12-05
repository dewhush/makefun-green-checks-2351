import { mkdir, writeFile } from "node:fs/promises";

const line =
  "Relax, every check is green: I wrote the code and the tests, so it's not a false positive, it's nepotism.";

const chars = Array.from(line).length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry must be 1..140 characters, got ${chars}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must be a single line");
}

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", line, "utf8");

console.log(line);
console.log(`characters: ${chars}`);
