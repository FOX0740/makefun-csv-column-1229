import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir)[0];
const data = readFileSync(inputDir + "/" + name);

const answers: number[] = [];
let fields = 1;
let quoted = false;

const length = data.length;
for (let i = 0; i < length; i++) {
  const byte = data[i];
  if (byte === 10) {
    answers.push(fields);
    fields = 1;
    quoted = false;
  } else if (byte === 34) {
    if (quoted && data[i + 1] === 34) i++; // doubled quote: literal, stay quoted
    else quoted = !quoted;
  } else if (byte === 44 && !quoted) {
    fields++;
  }
}

writeFileSync(
  outputDir + "/" + name.replace(/\.in$/, ".out"),
  answers.length ? answers.join("\n") + "\n" : "",
);
