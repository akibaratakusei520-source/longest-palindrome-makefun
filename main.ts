// Longest palindromic substring length per line, Manacher's algorithm O(n).
// Reads the single file in /input, writes answers to /output/<same id>.out.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

function longestPalindrome(s: string): number {
  const n = s.length;
  if (n === 0) return 0;
  // d1[i]: radius count of odd palindromes centred at i (length 2*d1[i]-1)
  const d1 = new Int32Array(n);
  let l = 0, r = -1, best = 1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++;
    d1[i] = k--;
    if (i + k > r) { l = i - k; r = i + k; }
    const len = 2 * d1[i] - 1;
    if (len > best) best = len;
  }
  // d2[i]: radius of even palindromes centred between i-1 and i (length 2*d2[i])
  const d2 = new Int32Array(n);
  l = 0; r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] === s[i + k]) k++;
    d2[i] = k--;
    if (i + k > r) { l = i - k - 1; r = i + k; }
    const len = 2 * d2[i];
    if (len > best) best = len;
  }
  return best;
}

const inputDir = process.env.INPUT_DIR ?? "/input";
const outputDir = process.env.OUTPUT_DIR ?? "/output";
const files = readdirSync(inputDir).filter((f) => f.endsWith(".in"));
mkdirSync(outputDir, { recursive: true });
for (const file of files) {
  const raw = readFileSync(`${inputDir}/${file}`, "utf8");
  const lines = raw.split("\n");
  if (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
  const answers = lines.map((line) =>
    String(longestPalindrome(line.endsWith("\r") ? line.slice(0, -1) : line)),
  );
  writeFileSync(`${outputDir}/${file.replace(/\.in$/, ".out")}`, answers.join("\n") + "\n");
}
