---
title: "Code Injection"
summary: "Injecting code into pages in transit and into applications, file upload and inclusion flaws, and how to prevent them."
---

# Code Injection

## The idea in plain language

**Code injection** means getting your data treated as **code**. It can happen in the network (a middleman adds a script to an HTTP page) or in the application (input is evaluated, uploaded as a program or included as a file).

## Two situations

| Situation | Where | Condition needed | Defence |
|---|---|---|---|
| In-transit injection | MITM adds JavaScript to a page | Unprotected HTTP | HTTPS and HSTS |
| Server side injection | Application executes user input | Unsafe functions or handling | Secure coding |

A script injected in transit runs with the **page's full rights**: it can read the page, change forms or redirect.

## Injection families

| Family | Interpreter that is fooled |
|---|---|
| SQL injection | Database |
| Command injection | Operating system shell |
| Code (eval) injection | The programming language itself |
| Cross-site scripting | Browser |
| LDAP, XPath, template injection | Their own engines |
| File inclusion | Server's include mechanism |

SQL and command injection have their own note in the last module.

## Worked example 1: eval injection

```python
import ast

def calc_vulnerable(expr):
    return eval(expr)                     # runs any Python expression

def calc_fixed(expr):
    return ast.literal_eval(expr)         # literals only: numbers, lists, strings

print(calc_vulnerable("__import__('platform').system()") != "")
print(calc_fixed("[1, 2, 3]"))
try:
    calc_fixed("__import__('platform').system()")
except ValueError:
    print("rejected")
```

Output:

```text
True
[1, 2, 3]
rejected
```

The harmless expression shows that `eval` can import modules, so it can do anything the program can.

## File upload vulnerability

If a server saves uploaded files inside the web root and runs scripts there, uploading a script means running code.

| Weak check | Why it fails |
|---|---|
| Client side JavaScript check | The request can be sent without the browser |
| `Content-Type` header | Chosen by the sender |
| Extension block list | Misses alternative extensions |

**Fixes**: allow list of extensions, check file contents, generate a new name, limit size, store outside the web root or in object storage, serve with `Content-Disposition: attachment` and `X-Content-Type-Options: nosniff`, and disable script execution in the upload folder.

## Worked example 2: file inclusion

| Type | Meaning |
|---|---|
| Local file inclusion (LFI) | Server includes a local file chosen by the user |
| Remote file inclusion (RFI) | Server includes a file from another host |

Path traversal (`../`) lets a user leave the intended folder.

```python
from pathlib import Path

BASE = Path("/srv/pages").resolve()

def page_path_vulnerable(name):
    return Path("/srv/pages") / name

def page_path_fixed(name):
    p = (BASE / name).resolve()
    if not p.is_relative_to(BASE):
        raise ValueError("outside the allowed folder")
    return p

print(page_path_vulnerable("../../etc/hostname"))
print(page_path_fixed("about.html"))
try:
    page_path_fixed("../../etc/hostname")
except ValueError as e:
    print(e)
```

Output:

```text
/srv/pages/../../etc/hostname
/srv/pages/about.html
outside the allowed folder
```

Better still, map a short key to a fixed file name and never use user text as a path.

## Server side request forgery

A related flaw: the server fetches a URL that the user supplies, so it can be made to reach internal services. Fix with an allow list of destinations, block private address ranges after DNS resolution, and do not follow redirects blindly.

## Detection and defence

**Detection**

- Logs with traversal sequences, shell metacharacters or unexpected code in parameters.
- New script files in upload directories (file integrity monitoring).
- The web server process starting a shell, which is a strong EDR signal.
- Page content differing from what the server sent, or blocked scripts in CSP reports.

**Defence**: avoid `eval` and shell calls; validate against allow lists; run with least privilege; HTTPS; Content Security Policy; a web application firewall as an extra layer only.

## Common mistakes

- Blocking a few bad strings instead of allowing known good input.
- Checking only the file extension.
- Normalising a path **after** checking it.
- Treating a firewall rule as a fix for the code.

## Exam notes

**Memorise**

- [ ] Data treated as code
- [ ] LFI versus RFI; upload defences
- [ ] Avoid eval, allow list, least privilege

**Likely questions**

1. **What is code injection?**
   Supplying input that an application executes as program code.
2. **Why is a client side check not enough?**
   The attacker controls the client and can send any request.
3. **How do you stop path traversal?**
   Resolve the full path and confirm it stays inside the base folder, or use an allow list.
4. **How can a middleman inject code?**
   By editing an unencrypted HTTP response.
