// Validates the quiz bank in src/App.jsx: structure, unique ids, and an even
// spread of correct answers across A–D. Run with: npm run check
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../src/App.jsx", import.meta.url), "utf8");
const grab = (name) => {
  const start = src.indexOf(`const ${name}=[`);
  const end = src.indexOf("\n];", start);
  if (start < 0 || end < 0) throw new Error(`${name} not found`);
  return Function(`"use strict";return ${src.slice(start + `const ${name}=`.length, end + 2)}`)();
};

const errors = [];
const questions = grab("QUESTIONS");
const flashcards = grab("FLASHCARDS");
const seen = new Set();
const dist = [0, 0, 0, 0];
for (const q of questions) {
  const where = `question ${q.id}`;
  if (seen.has(q.id)) errors.push(`${where}: duplicate id`);
  seen.add(q.id);
  for (const k of ["category", "question", "explanation", "strategy"])
    if (typeof q[k] !== "string" || !q[k].trim()) errors.push(`${where}: missing ${k}`);
  if (!["both", "broker"].includes(q.exam)) errors.push(`${where}: bad exam "${q.exam}"`);
  if (!Array.isArray(q.options) || q.options.length !== 4) errors.push(`${where}: needs 4 options`);
  else if (new Set(q.options).size !== 4) errors.push(`${where}: duplicate options`);
  if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct > 3) errors.push(`${where}: bad correct index`);
  else dist[q.correct]++;
}
const fcIds = new Set();
for (const f of flashcards) {
  if (fcIds.has(f.id)) errors.push(`flashcard ${f.id}: duplicate id`);
  fcIds.add(f.id);
  if (!f.front || !f.back || !f.category) errors.push(`flashcard ${f.id}: missing field`);
}

// No single letter should hold more than 30% of correct answers.
const max = Math.ceil(questions.length * 0.3);
dist.forEach((n, i) => { if (n > max) errors.push(`answer ${"ABCD"[i]} is correct ${n} times (max ${max})`); });

console.log(`${questions.length} questions, ${flashcards.length} flashcards`);
console.log(`correct answers: A ${dist[0]} · B ${dist[1]} · C ${dist[2]} · D ${dist[3]}`);
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("OK");
