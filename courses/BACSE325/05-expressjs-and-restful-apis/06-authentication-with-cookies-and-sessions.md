---
title: "Authentication with Cookies and Sessions"
summary: "Cookies and their security attributes, server-side sessions, password hashing, login and logout, and the membership lab."
---

# Authentication with Cookies and Sessions

## The idea

HTTP is **stateless**: each request arrives with no memory of earlier ones. To stay logged in, the server gives the browser a **cookie**, which the browser sends back with every request.

- **Cookie:** a small name-value pair stored by the browser.
- **Session:** data kept **on the server** for one visitor, found by a session id held in a cookie.
- **Authentication:** proving who you are. **Authorization:** what you may access.

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Express
  participant St as Session store
  B->>S: POST /login (email, password)
  S->>S: verify password hash
  S->>St: new session {userId}
  S-->>B: Set-Cookie: sid=random, HttpOnly
  B->>S: GET /dashboard (Cookie: sid)
  S->>St: look up sid
  St-->>S: {userId}
  S-->>B: dashboard
  B->>S: POST /logout
  S->>St: destroy session
  S-->>B: clear cookie
```

## Cookies

```js
res.cookie("theme", "dark", { maxAge: 86_400_000, httpOnly: true, sameSite: "lax" });
res.clearCookie("theme");
```

Reading needs `cookie-parser` (`app.use(cookieParser())`, then `req.cookies.theme`).

| Attribute | Effect |
| --- | --- |
| `httpOnly` | JavaScript cannot read it, limiting theft through XSS |
| `secure` | Sent only over HTTPS |
| `sameSite` | `strict`, `lax` or `none`; restricts cross-site sending (CSRF defence). `none` requires `secure` |
| `maxAge`, `expires` | Lifetime; without them it is a **session cookie** dropped when the browser closes |
| `path`, `domain` | Where it is sent |
| `signed` | Detects tampering (not encryption) |

A cookie can be edited by its owner, so never store `isAdmin=true` or a password in one.

## Cookies versus sessions

| | Cookie only | Server session |
| --- | --- | --- |
| Data lives | Browser | Server |
| Size | About 4 KB | Large |
| User can read or edit | Yes | Only sees the id |
| Revoke from server | Hard | Delete the session |

A third approach, **JWT** tokens, puts signed claims in the token itself; it needs no lookup but is harder to revoke.

## Storing passwords

Never store plain text: if the data leaks, every account is exposed, and people reuse passwords. Do not use a fast hash (MD5, SHA-256 alone). Use a slow, salted password hash: **bcrypt**, **scrypt** or **Argon2**. Node's `crypto.scrypt` needs no package.

```js
const crypto = require("node:crypto");

const salt = crypto.randomBytes(16);
const hash = crypto.scryptSync("secret123", salt, 64);
const same = crypto.timingSafeEqual(hash, crypto.scryptSync("secret123", salt, 64));
const wrong = crypto.timingSafeEqual(hash, crypto.scryptSync("secret124", salt, 64));
console.log(hash.length, same, wrong);
```

Output:

```text
64 true false
```

With the `bcrypt` package the equivalents are `await bcrypt.hash(password, 12)` and `await bcrypt.compare(password, stored)`.

## Worked example: Membership Subscription (Lab 14, complete)

```bash
npm install express express-session
```

```js
// membership.js
const express = require("express");
const session = require("express-session");
const crypto = require("node:crypto");
const { promisify } = require("node:util");

const scrypt = promisify(crypto.scrypt);
const app = express();
const users = new Map();                               // email -> user (use a database in practice)

app.use(express.urlencoded({ extended: false }));
app.use(session({
  name: "sid",
  secret: process.env.SESSION_SECRET || crypto.randomBytes(32).toString("hex"),
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",    // needs HTTPS
    maxAge: 30 * 60 * 1000,
  },
}));

const esc = (s) => s.replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const page = (body) => `<!DOCTYPE html><meta charset="utf-8"><title>Club</title>${body}`;

const form = (action, extra, message = "") => page(`
  <p>${message}</p>
  <form method="post" action="${action}">
    ${extra}
    <input name="email" type="email" placeholder="Email" required>
    <input name="password" type="password" placeholder="Password" minlength="8" required>
    <button>${action.slice(1)}</button>
  </form>
  <a href="/register">Register</a> <a href="/login">Login</a>`);

const nameField = '<input name="name" placeholder="Name" required>';
const text = (v) => (typeof v === "string" ? v.trim() : "");

app.get("/register", (req, res) => res.send(form("/register", nameField)));
app.get("/login", (req, res) => res.send(form("/login", "")));

app.post("/register", async (req, res) => {
  const name = text(req.body?.name);
  const email = text(req.body?.email).toLowerCase();
  const password = String(req.body?.password ?? "");
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8) {
    return res.status(400).send(form("/register", nameField, "Check your details"));
  }
  if (users.has(email)) {
    return res.status(409).send(form("/register", nameField, "Email already registered"));
  }
  const salt = crypto.randomBytes(16);
  const hash = await scrypt(password, salt, 64);
  users.set(email, { name, email, salt, hash, plan: "Basic" });
  res.redirect(303, "/login");
});

app.post("/login", async (req, res, next) => {
  const user = users.get(text(req.body?.email).toLowerCase());
  const password = String(req.body?.password ?? "");
  const ok = user && crypto.timingSafeEqual(user.hash, await scrypt(password, user.salt, 64));
  if (!ok) return res.status(401).send(form("/login", "", "Wrong email or password"));

  req.session.regenerate((err) => {                    // new id: blocks session fixation
    if (err) return next(err);
    req.session.email = user.email;
    req.session.save((err2) => (err2 ? next(err2) : res.redirect(303, "/dashboard")));
  });
});

function requireLogin(req, res, next) {
  if (!req.session.email || !users.has(req.session.email)) return res.redirect("/login");
  next();
}

app.get("/dashboard", requireLogin, (req, res) => {
  const user = users.get(req.session.email);
  res.set("Cache-Control", "no-store").send(page(`
    <h1>Welcome ${esc(user.name)}</h1>
    <p>Plan: ${user.plan}</p>
    <form method="post" action="/logout"><button>Logout</button></form>`));
});

app.post("/logout", (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie("sid");
    res.redirect(303, "/login");
  });
});

app.listen(3000);
```

**What happens:**

| Action | Result |
| --- | --- |
| Visit `/dashboard` when logged out | Redirect to `/login` |
| Register `asha@example.com` with 8 or more characters | Redirect to `/login` |
| Login with a wrong password | 401, "Wrong email or password" |
| Login correctly | Cookie `sid` set; dashboard shows name and "Plan: Basic" |
| Refresh the dashboard | Still logged in |
| Logout, then visit `/dashboard` | Redirect to `/login` |

Design points:

- The same message for unknown email and wrong password avoids revealing which accounts exist.
- `esc` protects the hand-built HTML; a template engine's `<%= %>` does this for you.
- The default **MemoryStore** leaks memory and loses sessions on restart; production uses a store such as `connect-mongo` or Redis.
- Behind a proxy that handles HTTPS, set `app.set("trust proxy", 1)` or the secure cookie is not sent.
- Limit repeated login attempts (for example with `express-rate-limit`).

## Common mistakes

**1. Plain passwords.**

```js
users.set(email, { password });                  // wrong: readable by anyone with the data
users.set(email, { salt, hash });                // right
```

**2. Keeping the old session id at login** (session fixation). Call `regenerate`.

**3. Logout that only clears the cookie.** The session stays valid on the server; `destroy` it.

**4. Hiding the link instead of protecting the route.** Check on the server for every protected request.

**5. `secure: true` on plain HTTP localhost**: no cookie is set and login seems to fail.

## Exam notes

Memorise: cookie versus session; `httpOnly`, `secure`, `sameSite`; hashing with salt; regenerate at login, destroy at logout; guard middleware.

**Likely questions**

1. *Why are sessions needed?* HTTP is stateless.
2. *Where is session data stored?* On the server; the cookie holds only the id.
3. *What does `httpOnly` prevent?* Reading the cookie from JavaScript.
4. *What is a salt?* Random data added to each password before hashing so equal passwords give different hashes.
5. *How do you protect a route?* Middleware that checks the session and redirects or returns 401.
