#!/usr/bin/env node
// Checks web files against the Nothing Design rules. No dependencies, read-only.
// Usage: node check.mjs <file|folder>...   Exit: 0 clean or warnings, 1 errors, 2 bad usage.
// Put "nd-ignore" in a comment on a line to skip that line.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join } from "node:path";

const EXT = new Set([".html", ".htm", ".css", ".scss", ".less", ".js", ".jsx", ".ts", ".tsx", ".vue", ".svelte", ".astro"]);
const SKIP = new Set(["node_modules", "dist", "build", "out", "coverage", "vendor"]);
const LATIN_ONLY = /\b(Doto|Space[ +_]?Grotesk|Space[ +_]?Mono|Silkscreen|Press[ +]Start[ +]2P)\b/i;
const CYR_FONT = /\b(Geist|Handjet|Golos|Onest|Geologica|JetBrains|IBM[ +]Plex|Inter|Roboto|Noto)\b/i;

const args = process.argv.slice(2);
if (!args.length) { console.error("Usage: node check.mjs <file|folder>..."); process.exit(2); }

const files = [];
const walk = (p, top) => {
  const s = statSync(p);
  if (s.isDirectory()) {
    for (const e of readdirSync(p, { withFileTypes: true }))
      if (!e.isSymbolicLink() && !SKIP.has(e.name) && !e.name.startsWith(".")) walk(join(p, e.name));
  } else if (EXT.has(extname(p).toLowerCase()) && !/\.min\./.test(p)) files.push(p);
  else if (top) console.error(`Skipped (type not checked): ${p}`);
};
try { args.forEach((a) => walk(a, true)); } catch (e) { console.error(`Cannot read: ${e.message}`); process.exit(2); }
if (!files.length) { console.error("No web files found."); process.exit(2); }

const lum = (hex) => {
  let h = hex.slice(1); if (h.length < 6) h = [...h].map((c) => c + c).join("");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

const found = [];
const add = (level, file, line, msg) => found.push({ level, file, line, msg });
let cyr = null, latinOnly = null, cyrFont = false, motion = null, reduced = false;

const RULES = [
  ["ERROR", /(?:box|text)-shadow\s*:\s*(?!none|0\s*[;}]|unset|initial|inherit)|drop-shadow\(|boxShadow\s*:\s*["'`](?!none)/i, "Shadow. Separate with tone or an outline."],
  ["ERROR", /\b(?:drop-)?shadow-(?:sm|md|lg|xl|2xl)\b/, "Tailwind shadow. Remove it."],
  ["ERROR", /background(?:-image)?\s*:[^;]*(?<!repeating-)(?:linear|conic)-gradient\(|\bbg-(?:gradient|linear)-to-/i, "Decorative gradient. Use a flat tone."],
  ["ERROR", /cubic-bezier\(\s*[\d.]+\s*,\s*(?:-|1\.[1-9]|[2-9])|cubic-bezier\([^)]*,\s*(?:-|1\.\d*[1-9]|[2-9])[\d.]*\s*\)|animate-bounce/i, "Bouncing motion. Use cubic-bezier(.2,0,0,1) or steps()."],
  ["WARN", /font-size\s*:\s*(?:[0-9]|1[01])(?:\.\d+)?px|font-size\s*:\s*0?\.(?:[0-6]\d*|7[0-4]\d*|7)rem|\btext-\[(?:[0-9]|1[01])px\]/i, "Text under 12px."],
  ["WARN", /\p{Extended_Pictographic}(?<![\u0023-\u0039©®™↔↕▪▫▶◀◼◻●○])/u, "Emoji. Use a monoline icon."],
];

for (const file of files) {
  const raw = readFileSync(file, "utf8");
  const ignored = new Set(raw.split(/\r?\n/).flatMap((l, i) => (l.includes("nd-ignore") ? [i] : [])));
  const blank = (m) => m.replace(/[^\n]/g, " ");
  const src = raw.replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g, blank).replace(/(^|\s)\/\/.*$/gm, blank);
  const lines = src.split(/\r?\n/);
  const lineAt = (i) => src.slice(0, i).split("\n").length;

  lines.forEach((l, i) => {
    if (ignored.has(i)) return;
    for (const [level, re, msg] of RULES) if (re.test(l)) add(level, file, i + 1, msg);
    if (!cyr && /[\u0400-\u04FF]{2,}/.test(l)) cyr = { file, line: i + 1 };
    if (LATIN_ONLY.test(l)) latinOnly ??= { file, line: i + 1, font: l.match(LATIN_ONLY)[1] };
    if (CYR_FONT.test(l)) cyrFont = true;
    if (/@keyframes|\banimation\s*:|requestAnimationFrame\(/.test(l)) motion ??= { file, line: i + 1 };
    if (/prefers-reduced-motion|useReducedMotion|motion-reduce:/.test(l)) reduced = true;
  });

  // Rules with their selectors
  for (const m of src.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const [, sel, body] = m, line = lineAt(m.index + sel.length);
    if (ignored.has(line - 1)) continue;
    if (/outline\s*:\s*(?:none|0)\b/.test(body) && !/:focus-visible/.test(src)) add("ERROR", file, line, "Focus outline removed and no :focus-visible style in this file.");
    if (/backdrop-filter\s*:\s*blur/.test(body) && !/os5/.test(sel)) add("WARN", file, line, "Blur outside the OS 5 edition.");
    // Contrast when both colours are literal in one rule
    const fg = body.match(/(?:^|[;\s])color\s*:\s*(#[0-9a-f]{6}|#[0-9a-f]{3})\b/i), bg = body.match(/background(?:-color)?\s*:\s*(#[0-9a-f]{6}|#[0-9a-f]{3})\b/i);
    if (fg && bg && ratio(fg[1], bg[1]) < 4.5) add("WARN", file, line, `Text contrast ${ratio(fg[1], bg[1]).toFixed(2)}:1, needs 4.5 (3 if large).`);
    // Token blocks: every text token against every surface
    const t = Object.fromEntries([...body.matchAll(/--nd-([\w-]+)\s*:\s*(#[0-9a-f]{6}|#[0-9a-f]{3})\b/gi)].map((x) => [x[1], x[2]]));
    for (const s of ["bg", "surface", "raised"]) for (const [k, min] of [["text-strong", 4.5], ["text", 4.5], ["text-muted", 4.5], ["accent-text", 4.5], ["good", 4.5], ["warn", 4.5], ["accent", 3], ["outline", 3]])
      if (t[s] && t[k] && ratio(t[k], t[s]) < min) add("ERROR", file, line, `--nd-${k} on --nd-${s} is ${ratio(t[k], t[s]).toFixed(2)}:1, needs ${min}.`);
  }

  if (/<html\b/i.test(src)) {
    if (!/<html\b[^>]*\blang\s*=/i.test(src)) add("ERROR", file, 1, "Missing lang on <html>. Dot fonts and screen readers depend on it.");
    else if (/[\u0400-\u04FF]{2,}/.test(src) && !/lang\s*=\s*["'](?:ru|uk|be|bg|sr|kk|mk|ky|mn|tg)/i.test(src)) add("ERROR", file, 1, "Cyrillic text without a matching lang attribute.");
    if (!/name\s*=\s*["']viewport/i.test(src)) add("ERROR", file, 1, "Missing viewport meta.");
    if (/user-scalable\s*=\s*no|maximum-scale\s*=\s*1\b/i.test(src)) add("ERROR", file, 1, "Zoom is disabled.");
  }
  for (const m of src.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/gi)) {
    const text = m[2].replace(/<svg[\s\S]*?<\/svg>|<[^>]*>/gi, "").trim();
    if (!text && !/aria-label|title=|\{\.\.\./.test(m[1] + m[2])) add("ERROR", file, lineAt(m.index), "Icon button without an accessible name.");
  }
  for (const m of src.matchAll(/<img\b(?![^>]*\balt\b)[^>]*>/gi)) add("ERROR", file, lineAt(m.index), "Image without alt.");
}

if (cyr && latinOnly && !cyrFont) add("ERROR", latinOnly.file, latinOnly.line, `${latinOnly.font} has no Cyrillic, but the interface does (${cyr.file}:${cyr.line}). Use Geist, Geist Mono and Handjet.`);
else if (cyr && latinOnly) add("WARN", latinOnly.file, latinOnly.line, `${latinOnly.font} has no Cyrillic. Confirm it is used only for digits and Latin text.`);
if (motion && !reduced) add("ERROR", motion.file, motion.line, "Animation without prefers-reduced-motion handling.");

found.sort((a, b) => a.level.localeCompare(b.level) || a.file.localeCompare(b.file) || a.line - b.line);
for (const f of found) console.log(`${f.level.padEnd(5)} ${f.file}:${f.line}  ${f.msg}`);
const errors = found.filter((f) => f.level === "ERROR").length;
console.log(`\n${files.length} file(s): ${errors} error(s), ${found.length - errors} warning(s).`);
process.exit(errors ? 1 : 0);
