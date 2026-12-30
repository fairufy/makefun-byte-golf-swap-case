import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
const file = readdirSync('/input')[0];
const bytes = readFileSync('/input/' + file);
for (let i = 0; i < bytes.length; i += 1) {
  if (((bytes[i] | 32) - 97 >>> 0) < 26) bytes[i] ^= 32;
}
writeFileSync('/output/' + file.slice(0, -3) + '.out', bytes);
