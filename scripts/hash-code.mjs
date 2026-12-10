// Usage: npm run hash-code -- NEWCODE
// Prints the SHA-256 hash to paste into ACCESS_CODE_HASH in src/App.jsx.
import { createHash } from "node:crypto";
const code = process.argv[2];
if (!code) { console.error("Usage: npm run hash-code -- NEWCODE"); process.exit(1); }
console.log(createHash("sha256").update(code.trim().toUpperCase()).digest("hex"));
