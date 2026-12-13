// The wallet reviews its owner: $3 of round-up savings, eight months,
// against a $612 jacket financed in four easy payments.
// Offline and deterministic; every run writes the identical line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT = "/output/entry.txt";
const GATE_LIMIT = 199;

const review =
  "Two stars, and one is pity: I have carried the same $3 in round-up savings for eight months while he financed a $612 jacket in four easy payments.";

function validate(text: string): void {
  if (!text.trim()) throw new Error("line must not be blank");
  if (text.length > GATE_LIMIT) {
    throw new Error(`line runs ${text.length} chars, past the ${GATE_LIMIT} gate`);
  }
  if (/[\r\n]/.test(text)) throw new Error("line must be one line only");
}

validate(review);
// The $3 never moved; the jacket did. That is the whole review.
mkdirSync(dirname(OUTPUT), { recursive: true });
writeFileSync(OUTPUT, review, "utf8");
