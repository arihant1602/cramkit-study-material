#!/usr/bin/env node
// Validates courses/ and (re)generates index.json, the single file apps fetch to
// discover every course, module and topic. Zero dependencies, Node 18+.
//
//   node scripts/build-index.mjs            validate + write index.json
//   node scripts/build-index.mjs --validate validate only (used on pull requests)
//   node scripts/build-index.mjs --check    fail if index.json is out of date

import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const COURSES_DIR = join(ROOT, "courses");
const INDEX_PATH = join(ROOT, "index.json");

const COURSE_RE = /^[A-Z]{2,6}\d{3}[A-Z]?$/;
const NUMBERED_RE = /^(\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)$/;

const errors = [];
const fail = (msg) => errors.push(msg);

const dirs = (p) =>
  readdirSync(p)
    .filter((n) => !n.startsWith(".") && statSync(join(p, n)).isDirectory())
    .sort();
const files = (p) =>
  readdirSync(p)
    .filter((n) => !n.startsWith(".") && statSync(join(p, n)).isFile())
    .sort();

const titleCase = (slug) =>
  slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (e) {
    fail(`${rel(path)}: invalid JSON (${e.message})`);
    return null;
  }
}

const rel = (p) => p.replace(ROOT + "/", "");

/** Minimal `---` frontmatter reader: flat `key: value` pairs only. */
function parseFrontmatter(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text);
  if (!m) return { data: {}, body: text };
  const data = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(line);
    if (!kv) continue;
    data[kv[1]] = kv[2].replace(/^(['"])(.*)\1$/, "$2").trim();
  }
  return { data, body: text.slice(m[0].length) };
}

const courses = [];

if (!existsSync(COURSES_DIR)) fail("courses/ directory is missing");
else {
  for (const code of dirs(COURSES_DIR)) {
    const cdir = join(COURSES_DIR, code);
    if (!COURSE_RE.test(code)) {
      fail(`courses/${code}: course folders must be the VIT course code in capitals, e.g. BACSE104`);
      continue;
    }

    const meta = existsSync(join(cdir, "course.json")) ? readJson(join(cdir, "course.json")) : null;
    if (!meta) {
      if (!existsSync(join(cdir, "course.json"))) fail(`courses/${code}: course.json is missing`);
      continue;
    }
    if (meta.code !== code) fail(`courses/${code}/course.json: "code" must equal the folder name`);
    if (!meta.title || typeof meta.title !== "string") fail(`courses/${code}/course.json: "title" is required`);
    if (meta.credits !== undefined && typeof meta.credits !== "number")
      fail(`courses/${code}/course.json: "credits" must be a number`);

    const modules = [];
    const seenOrders = new Set();
    for (const mid of dirs(cdir)) {
      const mm = NUMBERED_RE.exec(mid);
      if (!mm) {
        fail(`courses/${code}/${mid}: module folders must look like 01-module-name (lowercase, hyphens)`);
        continue;
      }
      if (seenOrders.has(mm[1])) fail(`courses/${code}: two modules share the number ${mm[1]}`);
      seenOrders.add(mm[1]);

      const mdir = join(cdir, mid);
      let mtitle = titleCase(mm[2]);
      const mjson = join(mdir, "module.json");
      if (existsSync(mjson)) {
        const mj = readJson(mjson);
        if (mj?.title) mtitle = String(mj.title);
      }

      const topics = [];
      const topicOrders = new Set();
      for (const f of files(mdir)) {
        // Images sit next to the topics that show them.
        if (f === "module.json" || /\.(png|jpe?g|webp|gif|svg)$/.test(f)) continue;
        const tm = /^(\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/.exec(f);
        if (!tm) {
          fail(`courses/${code}/${mid}/${f}: topics must look like 01-topic-name.md (lowercase, hyphens)`);
          continue;
        }
        if (topicOrders.has(tm[1])) fail(`courses/${code}/${mid}: two topics share the number ${tm[1]}`);
        topicOrders.add(tm[1]);

        const raw = readFileSync(join(mdir, f), "utf8");
        const { data, body } = parseFrontmatter(raw);
        if (!body.trim()) fail(`courses/${code}/${mid}/${f}: file is empty`);
        const h1 = /^#\s+(.+)$/m.exec(body)?.[1]?.trim();
        const topic = {
          id: f.replace(/\.md$/, ""),
          order: Number(tm[1]),
          title: data.title || h1 || titleCase(tm[2]),
        };
        if (data.summary) topic.summary = data.summary;
        topics.push(topic);
      }
      if (topics.length === 0) fail(`courses/${code}/${mid}: module has no topics yet`);
      modules.push({ id: mid, order: Number(mm[1]), title: mtitle, topics });
    }
    if (modules.length === 0) fail(`courses/${code}: course has no modules yet`);

    const course = { code, title: meta.title };
    if (meta.credits !== undefined) course.credits = meta.credits;
    course.modules = modules;
    courses.push(course);
  }
}

if (errors.length) {
  console.error(`\n${errors.length} problem(s) found:\n`);
  for (const e of errors) console.error(`  ✗ ${e}`);
  console.error("");
  process.exit(1);
}

const index = { version: 1, courses };
const output = JSON.stringify(index, null, 2) + "\n";
const topicCount = courses.reduce((n, c) => n + c.modules.reduce((m, mod) => m + mod.topics.length, 0), 0);
const mode = process.argv[2];

if (mode === "--validate") {
  console.log(`✓ ${courses.length} course(s), ${topicCount} topic(s) valid`);
} else if (mode === "--check") {
  const current = existsSync(INDEX_PATH) ? readFileSync(INDEX_PATH, "utf8") : "";
  if (current !== output) {
    console.error("index.json is out of date. Run: node scripts/build-index.mjs");
    process.exit(1);
  }
  console.log("✓ index.json is up to date");
} else {
  writeFileSync(INDEX_PATH, output);
  console.log(`✓ index.json written: ${courses.length} course(s), ${topicCount} topic(s)`);
}
