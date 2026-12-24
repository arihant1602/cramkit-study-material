---
title: "Form Validation with Regular Expressions"
summary: "Regular expression syntax, JavaScript regex methods, common validation patterns and live form validation."
---

# Form Validation with Regular Expressions

## The idea

**Validation** checks that input has an acceptable shape before using it. A **regular expression** (regex) is a small pattern language for describing shapes of text, such as "ten digits" or "something@something.something".

In JavaScript a regex is written `/pattern/flags` or `new RegExp("pattern", "flags")`.

## Syntax

| Token | Meaning |
| --- | --- |
| `^`, `$` | Start and end of the string |
| `.` | Any character except a newline |
| `\d`, `\w`, `\s` | Digit; letter, digit or `_`; whitespace |
| `\D`, `\W`, `\S` | The opposites |
| `[abc]`, `[a-z]` | One character from the set |
| `[^abc]` | One character not in the set |
| `*`, `+`, `?` | 0 or more, 1 or more, 0 or 1 |
| `{n}`, `{n,}`, `{n,m}` | Exact or ranged repetition |
| `a\|b` | a or b |
| `( )`, `(?: )` | Capturing group, non-capturing group |
| `(?=x)`, `(?!x)` | Lookahead: followed by x, or not |
| `\.` | A literal dot |

| Flag | Effect |
| --- | --- |
| `g` | All matches |
| `i` | Ignore case |
| `m` | `^` and `$` match at each line |
| `u`, `v` | Full Unicode handling |

## Methods

| Method | Gives |
| --- | --- |
| `regex.test(str)` | `true` or `false` |
| `regex.exec(str)` | Match details or `null` |
| `str.match(regex)` | Matches |
| `str.replace(regex, x)` | New string |
| `str.split(regex)` | Array of pieces |

## Why anchors matter

Without `^` and `$` a pattern only needs to match **somewhere** in the string.

```js
console.log(/\d{4}/.test("abc123456"));
console.log(/^\d{4}$/.test("abc123456"));
console.log(/^\d{4}$/.test("4821"));
```

Output:

```text
true
false
true
```

## Common patterns

```js
const rules = {
  email:  /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  mobile: /^[6-9]\d{9}$/,                      // Indian mobile number
  pin:    /^\d{6}$/,                           // postal PIN code
  user:   /^[A-Za-z][A-Za-z0-9_]{2,14}$/,      // 3 to 15 characters
  strong: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,
  regno:  /^\d{2}[A-Z]{3}\d{4}$/,              // for example 23BCE0001
};

const cases = [
  ["email", "asha@vit.ac.in"], ["email", "asha@vit"],
  ["mobile", "9876543210"],    ["mobile", "1234567890"],
  ["user", "a1_b"],            ["user", "1abc"],
  ["strong", "Vit@2026x"],     ["strong", "password"],
  ["regno", "23BCE0001"],      ["regno", "23bce0001"],
];

for (const [rule, value] of cases) {
  console.log(rule.padEnd(7), value.padEnd(15), rules[rule].test(value));
}
```

Output:

```text
email   asha@vit.ac.in  true
email   asha@vit        false
mobile  9876543210      true
mobile  1234567890      false
user    a1_b            true
user    1abc            false
strong  Vit@2026x       true
strong  password        false
regno   23BCE0001       true
regno   23bce0001       false
```

**Reading the password pattern:** each `(?=.*X)` looks ahead from the start to require at least one X without consuming characters; then `.{8,}` requires at least eight characters.

No short regex can fully validate email addresses. A simple shape check plus a confirmation email is the practical answer.

## Validation flow

```mermaid
flowchart TD
  S["User submits form"] --> P["preventDefault()"]
  P --> R{"Every rule passes?"}
  R -->|no| E["Show message beside each bad field"]
  E --> W["User corrects and resubmits"]
  W --> S
  R -->|yes| Q["Send to server"]
  Q --> V{"Server validates again"}
  V -->|bad| X["400 response with errors"]
  V -->|good| OK["Process the data"]
```

## Worked example: validated login (Lab 3, complete)

```html
<!-- validated-login.html -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Validated login</title>
  <style>
    .err { color: crimson; margin: 2px 0 10px; }
    input:hover { background: #fff8c4; }
  </style>
</head>
<body>
  <form id="f" novalidate>
    <label for="email">Email</label><br>
    <input id="email" autocomplete="username">
    <p class="err" id="emailErr"></p>

    <label for="pin">4-digit PIN</label><br>
    <input id="pin" type="password" inputmode="numeric">
    <p class="err" id="pinErr"></p>

    <button>Login</button>
    <p id="result" role="status"></p>
  </form>
  <script>
    const account = { username: "asha@vit.ac.in", pin: 4821 };
    const fields = {
      email: { re: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, msg: "Enter a valid email address" },
      pin:   { re: /^\d{4}$/, msg: "PIN must be exactly 4 digits" },
    };

    function validate(id) {
      const ok = fields[id].re.test(document.getElementById(id).value.trim());
      document.getElementById(id + "Err").textContent = ok ? "" : fields[id].msg;
      return ok;
    }

    for (const id of Object.keys(fields)) {
      document.getElementById(id).addEventListener("input", () => validate(id));
    }

    document.getElementById("f").addEventListener("submit", (e) => {
      e.preventDefault();
      const allOk = Object.keys(fields).map(validate).every(Boolean);
      if (!allOk) return;
      const email = document.getElementById("email").value.trim();
      const pin = Number(document.getElementById("pin").value);
      document.getElementById("result").textContent =
        email === account.username && pin === account.pin
          ? "Login successful" : "Wrong email or PIN";
    });
  </script>
</body>
</html>
```

**What happens:** typing `asha` shows "Enter a valid email address" under the box; the message disappears as soon as the text becomes a valid shape. Submitting bad input stops with messages beside both fields. `asha@vit.ac.in` with `4821` shows "Login successful".

`map(validate)` runs **all** checks so every error appears; `every(validate)` alone would stop at the first failure.

## The `pattern` attribute

```html
<input name="regno" required pattern="\d{2}[A-Z]{3}\d{4}" title="Like 23BCE0001">
```

The browser matches the **whole** value, so no `^` or `$` is needed, and no slashes are written.

## Built-in versus scripted versus server validation

| | HTML attributes | JavaScript | Server |
| --- | --- | --- | --- |
| Effort | Very low | Medium | Medium |
| Custom messages and cross-field rules | Limited | Yes | Yes |
| Can the user bypass it? | Yes | Yes | **No** |
| Purpose | Quick feedback | Better experience | Security and data integrity |

Client-side validation **never** replaces server-side validation.

## Common mistakes

**1. Unescaped dot.** `/vit.ac.in/` also matches `vitXacXin`. Write `/vit\.ac\.in/`.

**2. The `g` flag with `test`.** A global regex remembers `lastIndex`.

```js
const g = /a/g;
console.log(g.test("a"), g.test("a"), g.test("a"));
```

Output:

```text
true false true
```

Drop the `g` for validation.

**3. Lost backslashes in `RegExp` strings.** `new RegExp("\d+")` is the pattern `d+`. Write `new RegExp("\\d+")`.

**4. Catastrophic backtracking.** Patterns such as `^(a+)+$` can freeze on long non-matching input (a ReDoS attack). Avoid nested repetition and limit input length.

## Exam notes

Memorise: anchors, character classes, quantifiers, `test` versus `match`, and one email, one mobile and one password pattern.

**Likely questions**

1. *Write a regex for a 10-digit number.* `^\d{10}$`.
2. *Difference between `*`, `+` and `?`.* Zero or more, one or more, zero or one.
3. *Why use `^` and `$`?* So the whole input must match, not just a part.
4. *How do you stop a form from submitting when invalid?* Handle `submit` and call `preventDefault()`.
5. *Is JavaScript validation enough?* No; it can be disabled or bypassed.
