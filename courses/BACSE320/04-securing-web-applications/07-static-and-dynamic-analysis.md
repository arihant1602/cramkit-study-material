---
title: "Security Automation: Static and Dynamic Analysis"
summary: "SAST, DAST, dependency and secret scanning in a pipeline, taint analysis, ZAP, and measuring tool quality."
---

# Security Automation: Static and Dynamic Analysis

## The idea in plain language

People forget; a pipeline does not. **Static** analysis reads code without running it. **Dynamic** analysis attacks the running application from outside.

## Comparison

| Point | SAST | DAST |
|---|---|---|
| Looks at | Source or binaries | Running application |
| Knowledge | White box | Black box |
| Stage | While coding, on each commit | After deployment to test |
| Finds | Injection flows, weak functions, secrets | Misconfiguration, headers, runtime injection, auth problems |
| Gives location | Exact line | A request and response |
| Weakness | False positives; misses configuration | Misses untouched pages; slower |

Also: **IAST** (instrumented running app), **SCA** (dependency vulnerabilities), **secret scanning**, **fuzzing** (random or malformed input).

## Taint analysis

SAST often tracks **tainted** data from a **source** (request input) to a **sink** (query, shell, HTML) and reports paths that skip a **sanitiser**.

```mermaid
flowchart LR
  S["Source: request parameter"] --> P["Variable"]
  P --> Q["Sink: database query"]
  P --> Z["Sanitiser or parameter binding"] --> OK["Safe"]
```

## A tiny static check

Python's `ast` module can find calls to `eval`, showing the idea.

```python
import ast

code = """
x = input()
y = eval(x)
print("eval is a word")
"""

for node in ast.walk(ast.parse(code)):
    if isinstance(node, ast.Call) and getattr(node.func, "id", "") == "eval":
        print("line", node.lineno, "uses eval")
```

Output: `line 3 uses eval`

It ignores the string containing "eval", which a text search would flag.

## Tools

| Kind | Examples |
|---|---|
| SAST | Semgrep, CodeQL, Bandit (Python), SonarQube |
| DAST | OWASP ZAP, Burp Suite |
| SCA | Dependabot, OWASP Dependency-Check, `npm audit` |
| Secrets | Gitleaks |

### OWASP ZAP

ZAP is an intercepting proxy and scanner. **Passive scan** only reads traffic; **active scan** sends attack requests, so run it only against applications you own or are authorised to test.

Typical flow: set the browser to use ZAP as a proxy, explore or spider the site, review passive alerts, run an active scan on the chosen scope, then verify each alert by hand. The packaged baseline scan is passive:

```bash
docker run --rm -t ghcr.io/zaproxy/zaproxy:stable zap-baseline.py -t http://lab.test
```

```bash
bandit -r ./app
semgrep scan --config auto ./app
npm audit
```

## Testing an API

Run a test API on your own server, give the tool its OpenAPI description, and check each endpoint for authentication, **object level authorisation**, rate limits, input validation and excessive data in responses.

## Pipeline

| Gate | Check |
|---|---|
| Commit | Secret scan, linter |
| Pull request | SAST, SCA, tests |
| Staging | DAST baseline |
| Release | Fail on new critical findings |
| Production | Monitoring, scheduled scans |

## Worked example: comparing tools

An app has 25 known seeded flaws.

| Tool | Reported | True | Precision | Recall |
|---|---|---|---|---|
| SAST | 30 | 18 | $18/30 = 0.60$ | $18/25 = 0.72$ |
| DAST | 12 | 11 | $11/12 = 0.92$ | $11/25 = 0.44$ |

If 8 flaws are found by both, together they find $18 + 11 - 8 = 21$, recall $21/25 = 0.84$. They complement each other.

## Detection and defence

**Detection** is what these tools do. To keep them useful: tune rules, suppress with a written reason, fail builds only on new high severity issues. Watch logs for the scanner's traffic to confirm monitoring works.

## Handling results

| Result | Action |
|---|---|
| Confirmed flaw | Ticket with owner and deadline, then a regression test |
| False positive | Suppress that one rule at that line with a reason |
| Unclear | Manual reproduction before anyone rewrites code |

Introduce tools on an old codebase by recording existing findings as a baseline and blocking only new ones, then working the backlog down by severity.

## Common mistakes

- Running an active scan against production or a third party.
- Treating a clean report as proof of security.
- Ignoring business logic flaws, which tools rarely find.
- Scanning without authentication and missing most of the app.

## Exam notes

**Memorise**

- [ ] SAST versus DAST table
- [ ] Source, sink, sanitiser
- [ ] Passive versus active scan

**Likely questions**

1. **Which analysis needs no running program?**
   Static analysis.
2. **Why use both SAST and DAST?**
   Each finds flaws the other misses.
3. **What is SCA?**
   Checking third party components for known vulnerabilities.
4. **What is fuzzing?**
   Feeding malformed or random input to find crashes and unexpected behaviour.
