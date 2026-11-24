// Kontrollerar textmaterialet i public/texter.js: struktur, källa, nivåfördelning och
// att varje förståelsefråga har tre alternativ med ett giltigt rätt svar.
//   node verify.mjs
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("./public/texter.js", import.meta.url), "utf8");
if (!/window\.TEXTER\s*=\s*\[/.test(src)) throw new Error("hittar inte window.TEXTER i texter.js");
const TEXTER = eval(src.replace(/^[\s\S]*?window\.TEXTER\s*=\s*/, "").replace(/;\s*$/, ""));

let fel = 0;
const idag = new Set();
const ord = (s) => s.trim().split(/\s+/).length;

for (const t of TEXTER) {
  const problem = [];
  if (!t.id || idag.has(t.id)) problem.push("id saknas eller dubbleras");
  idag.add(t.id);
  if (!t.titel || !t.amne) problem.push("titel/ämne saknas");
  if (![1, 2].includes(t.niva)) problem.push("niva måste vara 1 eller 2");
  if (!t.kalla || t.kalla.length < 3) problem.push("källa saknas");
  const n = ord(t.text);
  if (n < 60 || n > 180) problem.push(`texten har ${n} ord (vill 60–180)`);
  if (!t.fraga || !t.fraga.q) problem.push("fråga saknas");
  else {
    if (!Array.isArray(t.fraga.alt) || t.fraga.alt.length !== 3) problem.push("frågan ska ha tre alternativ");
    if (!(t.fraga.ratt >= 0 && t.fraga.ratt < (t.fraga.alt || []).length)) problem.push("ratt utanför alternativen");
  }
  if (problem.length) { fel++; console.log("FEL ", t.id, "–", problem.join("; ")); }
  else console.log("ok  ", t.id.padEnd(22), n, "ord ", `nivå ${t.niva}`, "  källa:", t.kalla);
}

const n1 = TEXTER.filter((t) => t.niva === 1).length;
const n2 = TEXTER.filter((t) => t.niva === 2).length;
const amnen = [...new Set(TEXTER.map((t) => t.amne))].sort();
console.log(`\n${TEXTER.length} texter, ${fel} fel – nivå 1: ${n1}, nivå 2: ${n2}`);
console.log("ämnen:", amnen.join(", "));
process.exit(fel ? 1 : 0);
