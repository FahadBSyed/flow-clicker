const fs = require("fs").promises;
const path = require("path");

async function main() {
  const rootDir = path.resolve(__dirname, "..");
  const levelsDir = path.join(rootDir, "levels");
  const outputPath = path.join(levelsDir, "bundled-levels.js");

  const levelFiles = (await fs.readdir(levelsDir))
    .filter((fileName) => fileName.endsWith(".json"))
    .sort((left, right) => left.localeCompare(right));

  const bundledLevels = [];

  for (const fileName of levelFiles) {
    const filePath = path.join(levelsDir, fileName);
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw);

    if (!Array.isArray(parsed.levels)) {
      throw new Error(`Expected "levels" array in ${fileName}`);
    }

    bundledLevels.push(...parsed.levels);
  }

  const output = `window.FLOW_CLICKER_BUNDLED_LEVELS = ${JSON.stringify(bundledLevels, null, 2)};\n`;
  await fs.writeFile(outputPath, output, "utf8");

  console.log(`Wrote ${bundledLevels.length} bundled levels to ${outputPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
