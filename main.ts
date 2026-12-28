const fs = require("node:fs");
const path = require("node:path");

const inputDir = process.env.INPUT_DIR || "/input";
const outputDir = process.env.OUTPUT_DIR || "/output";
const inputName = fs.readdirSync(inputDir).find((name) => name.endsWith(".in"));
const id = inputName.slice(0, -3);
const text = fs.readFileSync(path.join(inputDir, inputName), "utf8");
const lines = text.split("\n");
if (lines.length > 0 && lines[lines.length - 1] === "") {
  lines.pop();
}
function swapAdjacentPairs(line) {
  // Array.from iterates Unicode code points, so emoji stay whole.
  const characters = Array.from(line);
  for (let index = 0; index + 1 < characters.length; index += 2) {
    const first = characters[index];
    characters[index] = characters[index + 1];
    characters[index + 1] = first;
  }
  return characters.join("");
}
const swappedLines = lines.map(swapAdjacentPairs);
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, id + ".out"), swappedLines.join("\n") + "\n");
