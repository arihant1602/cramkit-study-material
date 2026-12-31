---
title: "Secure Coding Anti-patterns"
summary: "Recurring coding habits that create vulnerabilities, with the safer replacement for each."
---

# Secure Coding Anti-patterns

## The idea in plain language

An **anti-pattern** is a habit that looks like a solution but causes trouble. Learn to spot them in code review.

## The catalogue

| Anti-pattern | Why it is bad | Do instead |
|---|---|---|
| Block list filtering | There is always another spelling | Allow list |
| Trusting client side validation | Requests can be forged | Validate on server |
| Boilerplate or default settings left on | Debug pages, default passwords, open CORS | Review and harden |
| Building queries or commands by joining strings | Injection | Parameters and argument lists |
| Trust by default between services | One breach spreads | Authenticate every call |
| Client and server not separated | Secrets and logic exposed | Keep sensitive logic on server |
| Rolling your own cryptography | Subtle flaws | Standard libraries |
| Catch all and ignore errors | Fails open, hides attacks | Handle, log, fail closed |
| Verbose errors to users | Leaks internals | Generic message, detailed log |
| Mass assignment | Client sets fields such as `is_admin` | Pick allowed fields explicitly |
| Secrets in code | Leak with the repository | Secrets manager |
| Predictable random numbers for tokens | Guessable | Cryptographic random source |

## Example 1: block list

```python
def clean_vulnerable(text):
    return text.replace("<script>", "")

print(clean_vulnerable("<scr<script>ipt>alert(1)"))
print(clean_vulnerable("<SCRIPT>alert(1)"))
```

Output:

```text
<script>alert(1)
<SCRIPT>alert(1)
```

Removing text once rebuilds the forbidden word, and capitals pass. **Fixed**: encode on output.

```python
import html
print(html.escape("<SCRIPT>alert(1)"))
```

Output: `&lt;SCRIPT&gt;alert(1)`

## Example 2: mass assignment

```python
ALLOWED = {"name", "phone"}

def update_vulnerable(user, form):
    user.update(form)
    return user

def update_fixed(user, form):
    user.update({k: v for k, v in form.items() if k in ALLOWED})
    return user

form = {"name": "Ravi", "is_admin": True}
print(update_vulnerable({"name": "r", "is_admin": False}, form))
print(update_fixed({"name": "r", "is_admin": False}, form))
```

Output:

```text
{'name': 'Ravi', 'is_admin': True}
{'name': 'Ravi', 'is_admin': False}
```

## Example 3: weak randomness

```python
import random, secrets

random.seed(2024); a = random.randint(0, 999999)
random.seed(2024); b = random.randint(0, 999999)
print(a == b)                        # predictable from the seed
print(len(secrets.token_hex(16)))    # use this for tokens
```

Output:

```text
True
32
```

## Code review checklist

- [ ] Where does each input come from, and where does it end up (source to sink)?
- [ ] Is every database and shell call parameterised?
- [ ] Is authorisation checked on the server for this object?
- [ ] Are errors handled without leaking?
- [ ] Any secrets, debug flags or wildcard CORS?

## Worked review

```javascript
app.get("/note", (req, res) => {
  db.query("SELECT * FROM notes WHERE id = " + req.query.id,
           (err, rows) => res.send(err ? err.stack : rows));
});
```

Three problems: string concatenation (SQL injection), no ownership check, and the error stack returned to the user.

```javascript
app.get("/note", requireLogin, (req, res) => {
  db.query("SELECT * FROM notes WHERE id = ? AND owner_id = ?",
           [req.query.id, req.session.userId],
           (err, rows) => {
             if (err) { console.error(err); return res.status(500).send("Something went wrong"); }
             res.json(rows);
           });
});
```

## Detection and defence

**Detection**: static analysis rules for dangerous functions, secret scanners, code review checklists. **Defence**: safe framework defaults, shared helper functions, linters that block the pattern from merging.

## Why anti-patterns survive

They work in the demo. The unsafe query returns the right rows for normal input, the catch all block hides the error, and the default password makes setup easy. Tests that use only friendly input never notice. Add hostile cases to tests and make the safe way the easiest way: a shared query helper, a framework that escapes by default and project templates with debug mode off.

## Common mistakes

- Fixing the one reported line and leaving the same pattern elsewhere.
- Adding a filter instead of changing how the data is used.
- Assuming a framework protects you even when its escape hatch is used.

## Exam notes

**Memorise**

- [ ] Block list, string building, trust by default, custom crypto, mass assignment
- [ ] Source to sink thinking

**Likely questions**

1. **Why is block listing weak?**
   Attackers find encodings and variations the list misses.
2. **What is mass assignment?**
   Binding all request fields to an object, letting users set protected ones.
3. **What is wrong with returning stack traces?**
   It reveals code structure and versions to an attacker.
4. **Give one anti-pattern in authentication.**
   Designing your own hashing scheme.
