---
title: "Node.js Setup and NPM Packages"
summary: "What Node.js is, installing it, running scripts, CommonJS and ES modules, package.json, npm and semantic versions."
---

# Node.js Setup and NPM Packages

## The idea

**Node.js** lets JavaScript run **outside the browser**, on your computer or a server. That makes one language usable for both front end and back end.

**Definition.** Node.js is an open-source, cross-platform JavaScript **runtime** built on Google's **V8** engine, with an **event-driven, non-blocking I/O** model. It is not a language and not a framework.

```mermaid
flowchart TD
  A["Your JavaScript"] --> N["Node.js APIs: fs, http, events"]
  N --> V["V8: compiles and runs JavaScript"]
  N --> L["libuv: event loop and thread pool"]
  L --> O["Operating system: files, network, timers"]
```

| | Browser | Node.js |
| --- | --- | --- |
| Global object | `window` | `global` (`globalThis` works in both) |
| DOM | Yes | No |
| File system, raw servers | No | Yes |
| Modules | ES modules | CommonJS and ES modules |

Node runs your JavaScript on **one main thread**. Waiting work (network, disk) is delegated, so one process can handle many connections. Long CPU calculations block everything.

## Setup

1. Install an **LTS** (Long Term Support) release from nodejs.org, or with a version manager such as `nvm`.
2. Check it:

```bash
node -v
npm -v
node hello.js      # run a file
node               # interactive prompt (REPL); .exit to leave
node --watch app.js   # restart on file changes
```

```js
console.log("Hello from Node");
console.log(typeof window, typeof process);
```

Output:

```text
Hello from Node
undefined object
```

## Modules

| | CommonJS | ES modules |
| --- | --- | --- |
| Import | `const x = require("x")` | `import x from "x"` |
| Export | `module.exports = value` | `export`, `export default` |
| Loading | Synchronous, at run time | Static, analysed before execution |
| Chosen by | `.cjs`, or `.js` with `"type": "commonjs"` | `.mjs`, or `.js` with `"type": "module"` |
| `__dirname` | Available | Use `import.meta.dirname` (Node 20.11+) |
| Top-level `await` | No | Yes |
| Relative path extension | Optional | **Required** |

Set `"type"` in `package.json` explicitly so there is no doubt. Core modules may be written with the `node:` prefix, for example `node:fs`.

### Worked example: your own module

```js
// math.cjs
function add(a, b) { return a + b; }
module.exports = { add };
```

```js
// main.cjs
const { add } = require("./math.cjs");
const path = require("node:path");
console.log(add(2, 3), path.extname("notes.md"));
```

Running `node main.cjs` prints:

```text
5 .md
```

The same with ES modules:

```js
// math.mjs
export function add(a, b) { return a + b; }
```

```js
// main.mjs
import { add } from "./math.mjs";
console.log(add(10, 5));
```

`node main.mjs` prints `15`.

## npm and packages

**npm** is the package manager installed with Node, and also the name of the public registry of packages.

```bash
npm init -y                    # create package.json
npm install express            # add to "dependencies"
npm install --save-dev nodemon # add to "devDependencies"
npm uninstall express
npm ci                         # clean install exactly from the lock file
npm run start                  # run a script
npx cowsay hi                  # run a package's command
```

```json
{
  "name": "task-app",
  "version": "1.0.0",
  "type": "module",
  "scripts": { "start": "node server.js", "dev": "node --watch server.js" },
  "dependencies": { "express": "^5.1.0" }
}
```

| Item | Purpose |
| --- | --- |
| `package.json` | Name, scripts, dependency ranges |
| `package-lock.json` | Exact versions installed; **commit it** |
| `node_modules/` | Installed code; do **not** commit |
| Local install | In the project; the normal choice |
| Global install (`-g`) | Command-line tools for the whole machine |

### Semantic versioning: MAJOR.MINOR.PATCH

| Range | Accepts | Meaning |
| --- | --- | --- |
| `4.2.1` | Only that | Exact |
| `~4.2.1` | 4.2.x from 4.2.1 | Patch updates |
| `^4.2.1` | 4.x.x from 4.2.1 | Minor and patch updates (npm default) |

MAJOR means breaking changes, MINOR new compatible features, PATCH fixes. Below 1.0.0, `^0.2.3` only allows `0.2.x`.

## Second example: using a core module

```js
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const file = path.join(os.tmpdir(), "note.txt");
fs.writeFileSync(file, "line one\n");
fs.appendFileSync(file, "line two\n");
console.log(fs.readFileSync(file, "utf8").trim().split("\n"));
fs.unlinkSync(file);
```

Output:

```text
[ 'line one', 'line two' ]
```

`...Sync` functions block the thread. They are fine in start-up scripts; a server should use `node:fs/promises`.

## The `process` object

```js
// info.js
const args = process.argv.slice(2);          // words typed after the file name
const port = Number(process.env.PORT ?? 3000);
console.log(args, port);
```

`node info.js a b` prints `[ 'a', 'b' ] 3000`, and `PORT=8080 node info.js` prints `[] 8080`. Settings and secrets are normally passed as environment variables; `node --env-file=.env app.js` loads them from a file that you keep out of version control.

## Common mistakes

**1. Mixing module systems.**

```text
ReferenceError: require is not defined in ES module scope
```

Use `import`, or rename the file to `.cjs`.

**2. Missing extension in ESM.** `import "./math"` fails; write `./math.mjs` or `./math.js`.

**3. Committing `node_modules`.** Add it to `.gitignore`.

**4. Installing everything globally**, so another machine lacks the dependency.

**5. Trusting any package.** Check the name and maintainer; misspelled packages can carry malware.

## Exam notes

Memorise: runtime on V8, non-blocking I/O; `npm init`, `npm install`; `package.json` versus lock file; `^` versus `~`; CommonJS versus ESM.

**Likely questions**

1. *What is Node.js?* A JavaScript runtime built on V8 for running code outside the browser.
2. *Is Node single threaded?* JavaScript runs on one main thread; libuv and the OS do I/O in the background.
3. *What is npm?* The package manager and registry for JavaScript.
4. *`dependencies` versus `devDependencies`?* Needed at run time versus only during development.
5. *What does `^1.4.0` allow?* Any 1.x version from 1.4.0, not 2.0.0.
