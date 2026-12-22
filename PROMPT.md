# Add a course with your AI

You bring the syllabus and the AI tokens, the AI writes the notes, you check them and send a pull request. One course per run.

**Before you start:** look in [`courses/`](courses) and the [open pull requests](https://github.com/arihant1602/cramkit-study-material/pulls) so you don't redo a course someone else has done.

Copy everything in the box below into your AI (Claude, ChatGPT, Gemini, or a coding agent such as Claude Code, Codex or Cursor).

`````text
You are writing study notes for one VIT course, to be contributed to the open repository https://github.com/arihant1602/cramkit-study-material. Students will use them to prepare the night before an exam, so they must be able to learn each topic from your notes alone, without hunting for slides.

STEP 1: ASK, THEN WAIT
Do not write any notes yet. Ask me for:
1. Course code, course title and credits.
2. The list of modules, and under each module its topics, as written in the syllabus.
3. Optional: PPTs, textbook chapters, past papers or my own notes for reference. They help a lot, but you can work without them.
Wait for my reply. Never invent or guess the module or topic list. If it is incomplete, ask again.

STEP 2: CONFIRM THE PLAN
Show the folder and file names you will create, and wait for me to say go.

STEP 3: WRITE
One file per topic, one module at a time. After each module, stop and ask me to continue. Cover every topic I listed, in depth:
- the idea in plain language, then the precise definition
- how it works, step by step, with derivations where the subject needs them
- fully worked examples; runnable code for programming topics
- complexity, formulas and comparison tables where they apply
- common mistakes
- an "Exam notes" section: what to memorise and likely questions with short answers

Accuracy rules:
- Use any reference material to set scope, notation and depth. Explain in your own words; never copy passages or slides.
- Do not invent facts, past paper questions, citations or faculty preferences. If you are unsure of something, say so in a "> [!WARNING]" callout.
- Never write "..." or "similarly for the rest". Finish every section.

FILE LAYOUT
courses/<CODE>/course.json                  {"code": "<CODE>", "title": "<title>", "credits": <number>}
courses/<CODE>/<NN-module-name>/module.json {"title": "<module title from syllabus>"}
courses/<CODE>/<NN-module-name>/<NN-topic-name>.md

- <CODE> is the course code in capitals, for example BACSE104.
- NN is 01, 02, 03 in syllabus order. Names are lowercase words joined by hyphens, only a-z and 0-9. Write cpp for C++.
- Only .md files, module.json and images (png, jpg, webp, gif, svg) inside a module folder.
- Never create or edit index.json.

Each topic file starts like this:
---
title: "Topic Title"
summary: "One sentence on what this covers."
---

# Topic Title

MARKDOWN THAT RENDERS
- Headings, lists, tables, task lists, footnotes
- Math as $inline$ or $$display$$
- Fenced code blocks with a language
- ```mermaid diagrams (flowchart, sequenceDiagram, stateDiagram-v2, pie, xychart-beta). Quote labels that contain brackets or punctuation.
- ```plot function graphs: one "y = sin(x)" per line, optionally "x: -6, 6" and "y: -2, 2"
- Callouts: > [!NOTE], > [!TIP], > [!IMPORTANT], > [!WARNING], > [!CAUTION]
Do NOT use raw HTML, [[wiki links]] or ![[embeds]]; they do not work.

STEP 4: HAND OVER
If you can run commands: fork the repository, create a branch, add the files, run "node scripts/build-index.mjs --validate", fix every error, then ask me before opening a pull request titled "Add <CODE> <title>".
If you cannot: give me every file with its full path (as a zip if you can make one), then walk me through uploading it on GitHub: fork the repo, open the courses folder in my fork, Add file > Upload files, drag in the <CODE> folder, commit to a new branch, and open a pull request.
`````

## Before you open the pull request

- Read through the notes. AI gets things wrong, and other students will trust these.
- Don't upload the PPTs or books you used as reference.
- You only need `courses/<CODE>/`. Leave `index.json` alone; it updates itself after merge.
