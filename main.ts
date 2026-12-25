import { chmodSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const entry = `Moth & Brass sells repaired second-hand lamps, dents and all.
Job: "Three shelf cards from these notes. Keep fault, fix, price: A wobbly stem, rewired, $38. B dented shade, new cord, $24. C switch clicks twice, cleaned, $31."
Agent, first try:
A. A handsome lamp, freshly rewired and ready for your desk. $38.
B. A charming lamp with a brand-new cord, ready to glow. $24.
C. A sweet little lamp, switch cleaned, ready for bedside duty. $31.
Shift lead: 6/10. "Pretty. You hid every fault and invented the charm. We sell lamps, not secrets."
Agent, again:
A. Fault: stem wobbles. Fix: rewired; the wobble is still there, slight. $38.
B. Fault: shade is dented. Fix: new cord fitted; dent left exactly as found. $24.
C. Fault: switch clicks twice. Fix: cleaned; try the click before you buy. $31.
Shift lead: 9/10. "Now a buyer can choose with eyes open. That's the whole shop. You're hired for Saturdays."
`;

const length = [...entry].length;
if (length < 1 || length > 1000) {
  throw new Error(`entry length ${length} outside 1..1000`);
}
const required = [
  "sells repaired second-hand lamps",
  "Job:",
  "Agent, first try:",
  "6/10",
  "Agent, again:",
  "9/10",
  "$38",
  "$24",
  "$31",
];
for (const part of required) {
  if (!entry.includes(part)) {
    throw new Error(`entry is missing required part: ${part}`);
  }
}
if (/https?:\/\//.test(entry)) {
  throw new Error("entry must not contain a link");
}

const preferred = "/output/entry.txt";
let target = preferred;
try {
  mkdirSync(dirname(preferred), { recursive: true });
} catch {
  target = join(process.cwd(), "output", "entry.txt");
  mkdirSync(dirname(target), { recursive: true });
}
if (!existsSync(dirname(target))) {
  mkdirSync(dirname(target), { recursive: true });
}
writeFileSync(target, entry, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // A read-only permission tweak must not lose a written entry.
}
console.log(`wrote ${length} characters to ${target}`);
process.exit(0);
