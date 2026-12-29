import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

// Byte-level: ASCII a-z <-> A-Z only, every other byte is written out untouched.
const inputDir = "/input";
const outputDir = "/output";
const fileName = readdirSync(inputDir).find((file) => file.endsWith(".in"))!;
const testId = fileName.slice(0, -3);
const bytes = readFileSync(`${inputDir}/${fileName}`);

for (let index = 0; index < bytes.length; index += 1) {
  const byte = bytes[index];
  if (byte >= 97 && byte <= 122) {
    bytes[index] = byte - 32;
  } else if (byte >= 65 && byte <= 90) {
    bytes[index] = byte + 32;
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/${testId}.out`, bytes);
