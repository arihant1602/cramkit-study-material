#!/usr/bin/env node
// Validates courses/ and syllabus/ and (re)generates the files apps fetch. Zero dependencies, Node 18+.
//
//   index.json            every course with notes, its modules and topics
//   syllabus-index.json   every course with a syllabus: code, title, credits, size
//   syllabus-search.json  the topics in every syllabus, for searching
//
//   node scripts/build-index.mjs            validate + write all three
//   node scripts/build-index.mjs --syllabus validate + write only the two syllabus files
//   node scripts/build-index.mjs --validate validate only (used on pull requests)
//   node scripts/build-index.mjs --check    fail if any of them is out of date

import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const COURSES_DIR = join(ROOT, "courses");
const INDEX_PATH = join(ROOT, "index.json");

const COURSE_RE = /^[A-Z]{2,6}\d{3}[A-Z]?$/;
const NUMBERED_RE = /^(\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)$/;

const mode = process.argv[2];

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

if (mode === "--syllabus") {
  // The notes aren't read, so half-written ones don't get in the way.
} else if (!existsSync(COURSES_DIR)) fail("courses/ directory is missing");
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

// ---------- syllabi ----------
const SYLLABUS_DIR = join(ROOT, "syllabus");
const SYLLABUS_CODE_RE = /^[A-Z]{3,6}\d{3,4}[A-Z]?$/;
const isText = (v) => typeof v === "string" && v.trim() !== "";
const isHours = (v) => v === undefined || (Number.isFinite(v) && v > 0);
const syllabi = [];
const search = {};

for (const f of existsSync(SYLLABUS_DIR) ? files(SYLLABUS_DIR) : []) {
  const where = `syllabus/${f}`;
  const code = f.replace(/\.json$/, "");
  if (!f.endsWith(".json") || !SYLLABUS_CODE_RE.test(code)) {
    fail(`${where}: syllabus files must be the VIT course code in capitals, e.g. BCSE304L.json`);
    continue;
  }
  const s = readJson(join(SYLLABUS_DIR, f));
  if (!s) continue;
  const before = errors.length;
  if (s.code !== code) fail(`${where}: "code" must equal the file name`);
  if (!isText(s.title)) fail(`${where}: "title" is required`);
  if (!Number.isFinite(s.credits)) fail(`${where}: "credits" must be a number`);
  for (const k of ["objectives", "outcomes", "textbooks", "references", "evaluation"])
    if (s[k] !== undefined && !(Array.isArray(s[k]) && s[k].every(isText))) fail(`${where}: "${k}" must be a list of text`);
  for (const k of ["modules", "experiments", "sections"])
    if (s[k] !== undefined && !Array.isArray(s[k])) fail(`${where}: "${k}" must be a list`);
  if (errors.length > before) continue;
  const { modules = [], experiments = [], sections = [] } = s;
  modules.forEach((m, i) => {
    if (m.n !== i + 1) fail(`${where}: module ${i + 1} is numbered ${m.n}`);
    if (!isText(m.title)) fail(`${where}: module ${i + 1} needs a "title"`);
    if (m.topics !== undefined && !isText(m.topics)) fail(`${where}: module ${i + 1} "topics" must be text`);
    if (!isHours(m.hours)) fail(`${where}: module ${i + 1} "hours" must be a number`);
  });
  experiments.forEach((e, i) => {
    if (!isText(e.text) || !isHours(e.hours)) fail(`${where}: experiment ${i + 1} needs "text", and "hours" as a number if given`);
  });
  sections.forEach((x, i) => {
    if (!isText(x.title) || !isText(x.text)) fail(`${where}: section ${i + 1} needs a "title" and "text"`);
  });
  if (!modules.length && !experiments.length && !sections.length) fail(`${where}: needs modules, experiments or sections`);
  if (errors.length > before) continue;

  syllabi.push({
    code,
    title: s.title,
    credits: s.credits,
    ...(s.club ? { club: true } : {}),
    ...(modules.length ? { modules: modules.length } : {}),
    ...(experiments.length ? { experiments: experiments.length } : {}),
  });
  // The club courses all share one text, so only their names are worth searching.
  if (!s.club) {
    const flat = (t = "") => t.replace(/\s+/g, " ").trim();
    search[code] = [
      ...modules.map((m) => [`Module ${m.n}: ${m.title}`, flat(m.topics)]),
      ...(experiments.length ? [["Experiments", flat(experiments.map((e) => e.text).join(" · ")).slice(0, 3000)]] : []),
      ...sections.map((x) => [x.title, flat(x.text).slice(0, 3000)]),
    ];
  }
}

if (errors.length) {
  console.error(`\n${errors.length} problem(s) found:\n`);
  for (const e of errors) console.error(`  ✗ ${e}`);
  console.error("");
  process.exit(1);
}

const topicCount = courses.reduce((n, c) => n + c.modules.reduce((m, mod) => m + mod.topics.length, 0), 0);
const summary = `${courses.length} course(s), ${topicCount} topic(s), ${syllabi.length} syllabi`;
const syllabusOutputs = [
  [join(ROOT, "syllabus-index.json"), JSON.stringify({ version: 1, courses: syllabi }) + "\n"],
  [join(ROOT, "syllabus-search.json"), JSON.stringify({ version: 1, courses: search }) + "\n"],
];
const outputs = [[INDEX_PATH, JSON.stringify({ version: 1, courses }, null, 2) + "\n"], ...syllabusOutputs];

if (mode === "--validate") {
  console.log(`✓ ${summary} valid`);
} else if (mode === "--check") {
  const stale = outputs.filter(([path, text]) => !existsSync(path) || readFileSync(path, "utf8") !== text);
  if (stale.length) {
    console.error(`${stale.map(([p]) => rel(p)).join(", ")} out of date. Run: node scripts/build-index.mjs`);
    process.exit(1);
  }
  console.log("✓ generated files are up to date");
} else {
  for (const [path, text] of mode === "--syllabus" ? syllabusOutputs : outputs) writeFileSync(path, text);
  console.log(mode === "--syllabus" ? `✓ written: ${syllabi.length} syllabi` : `✓ written: ${summary}`);
}
