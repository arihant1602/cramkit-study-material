# CramKit Study Material (VIT)

Open, community-written study notes for VIT courses, as plain Markdown. Organised the way the courses are taught: **course → module → topic**.

Notes are read in CramKit's Library, but they're ordinary Markdown files, so you can read them on GitHub, in Obsidian, or anywhere else.

## Layout

```
courses/
  BACSE104/                                  ← VIT course code, capitals
    course.json                              ← code, title, credits
    01-fundamentals-of-c-programming/        ← module: NN-name
      module.json                            ← { "title": "Fundamentals of C Programming" }
      01-structure-of-c-program.md           ← topic: NN-name.md
      02-operators-and-conversions.md
    02-pointers-structures-and-file-handling-in-c/
      ...
syllabus/
  BCSE304L.json                              ← the official syllabus of a course, as data
index.json                                   ← generated, do not edit by hand
syllabus-index.json                          ← generated
syllabus-search.json                         ← generated
```

The `NN-` prefix sets the order, so modules and topics appear in syllabus order.

## Adding or improving notes

**Adding a whole course? Use [PROMPT.md](PROMPT.md)**: your AI asks for the syllabus and writes the notes.

By hand:

1. Fork, then add files under `courses/<COURSE_CODE>/`. Copy the starters in [`_templates/`](_templates).
2. Run the checker: `node scripts/build-index.mjs --validate` (Node 18+, no install needed).
3. Open a pull request. CI runs the same check. After merge, `index.json` is regenerated automatically.

### Rules

- **Course folder** is the exact VIT course code in capitals (`BACSE104`) with a `course.json`.
- **Module and topic names** are lowercase with hyphens and a two-digit prefix: `01-pointers`, `03-dynamic-memory-allocation.md`. Write `cpp` for C++.
- **One topic per file.** Aim for something a student can read in one sitting.
- **Titles** come from the optional frontmatter `title:`, then the first `# Heading`, then the file name.
- Optional frontmatter `summary:` shows under the topic in the course outline.
- Standard Markdown plus GFM tables, `$…$` / `$$…$$` math (KaTeX), fenced code blocks, and ```` ```mermaid ```` diagrams (flowcharts, `pie`, `xychart-beta` bar/line charts).
- Callouts: `> [!NOTE]`, `> [!TIP]`, `> [!WARNING]` and friends.
- Function graphs: a ```` ```plot ```` block with one `y = …` per line, optionally `x: -6, 6` and `y: -2, 4`.
- Images: put the file next to the note and link it relatively, `![alt](diagram.png)`. Raw HTML is not rendered.
- AI-written notes are welcome; read and check them before you send them. Don't copy paid or copyrighted material (textbook chapters, faculty slides marked confidential, etc.).

## Fixing a syllabus

`syllabus/<COURSE_CODE>.json` holds a course's syllabus: objectives, outcomes, modules with hours and topics, experiments and books. A script read them from VIT's syllabus PDFs, most of them collected by [ExamCooker](https://examcooker.acmvit.in/syllabus). Files marked `"scanned": true` came from scanned pages, so expect the odd misread word.

Spotted a mistake? Edit the file and open a pull request. If a syllabus here disagrees with VTOP, VTOP is right.

## Using the data from your own app

Everything is static, no API key needed:

```
https://raw.githubusercontent.com/<owner>/cramkit-study-material/main/index.json
https://raw.githubusercontent.com/<owner>/cramkit-study-material/main/courses/<CODE>/<module>/<topic>.md
```

`index.json` lists every course, module and topic with titles and order; the topic path is `courses/<code>/<module.id>/<topic.id>.md`.

## Licence

The syllabi are VIT's own text and aren't covered by the licence below.

Notes and code in this repository are shared under [CC BY-SA 4.0](LICENSE): reuse them, credit CramKit Study Material contributors, and share changes under the same licence. By opening a pull request you agree to this.
