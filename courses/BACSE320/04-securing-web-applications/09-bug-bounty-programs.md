---
title: "Bug Bounty Programs"
summary: "Responsible disclosure and paid bounty programs: scope, rules, safe harbour, triage and writing a good report."
---

# Bug Bounty Programs

## The idea in plain language

A company invites outside researchers to report flaws and rewards them. It gets many eyes; researchers get a legal, structured way to help.

## Disclosure models

| Model | Meaning |
|---|---|
| Vulnerability disclosure program (VDP) | A channel and rules for reports, usually unpaid |
| Bug bounty | VDP with monetary rewards |
| Coordinated disclosure | Details published after a fix, by agreement |
| Full disclosure | Published immediately; risky to users |
| Private program | Invited researchers only |

Platforms such as HackerOne, Bugcrowd and Intigriti host programs.

## What a policy states

| Item | Example |
|---|---|
| In scope | `*.app.example`, the mobile app |
| Out of scope | Third party services, physical attacks |
| Forbidden | Denial of service, social engineering, accessing others' data |
| Safe harbour | No legal action for good faith research within the rules |
| Rewards | By severity |
| Response times | First reply within 5 days |

> [!IMPORTANT]
> A bounty policy is your authorisation, and it covers **only** what it says. A site without one has given no permission: testing it can be an offence under the IT Act, 2000. Flaws in Indian systems can also be reported to CERT-In.

## Researcher conduct

Use your own test accounts, stop at the minimum proof, never download other people's data, report privately, and do not publish without agreement. Demanding payment under threat is extortion, not bounty hunting.

## Writing a good report

| Part | Content |
|---|---|
| Title | "IDOR on /invoice lets any user read others' invoices" |
| Severity | With CVSS vector |
| Steps | Numbered, with your test accounts |
| Evidence | Request and response, data redacted |
| Impact | Who is affected and how |
| Fix suggestion | Ownership check |

## Company workflow

```mermaid
flowchart LR
  A["Report"] --> B["Triage"]
  B -->|"Duplicate or out of scope"| C["Close with reason"]
  B -->|"Valid"| D["Rate severity"]
  D --> E["Fix"]
  E --> F["Reward and disclose"]
```

## Worked example: budgeting

Reward table: critical ₹80,000, high ₹30,000, medium ₹10,000, low ₹2,000. In a year the program accepts 2 critical, 5 high, 12 medium and 20 low reports.

$$2 \times 80000 + 5 \times 30000 + 12 \times 10000 + 20 \times 2000 = 4{,}70{,}000$$

That is ₹4,70,000 in rewards, for $39$ valid reports, an average of about ₹12,051. Triage staff time is an additional cost.

## Bounty compared with a penetration test

| Point | Bug bounty | Penetration test |
|---|---|---|
| Duration | Continuous | Fixed window |
| Testers | Many, self chosen | Small hired team |
| Payment | Per valid finding | For effort |
| Coverage | Uneven, follows rewards | Planned and documented |

Use both; neither replaces secure development.

## Detection and defence

**Detection**: researcher traffic should show in monitoring; ask them to add an identifying header so it can be told apart, without ignoring it. **Defence**: publish a `security.txt` file (RFC 9116) with a contact, have a triage owner, fix quickly and add regression tests.

## Triage in practice

The triager reproduces the report with fresh test accounts, checks for duplicates, assigns a severity and replies with what happens next. If severity is disputed, argue from the CVSS metrics and the real impact, not from the reward table.

| Report | Likely outcome |
|---|---|
| Ownership bypass with clear steps | Accepted, high |
| Missing header with no demonstrated impact | Informational |
| Scanner output pasted without proof | Rejected |
| Flaw in a third party service | Out of scope, forward to the vendor |

A `security.txt` file is served at `/.well-known/security.txt` and carries at least `Contact` and `Expires` fields.

## Common mistakes

- Launching a bounty before fixing obvious issues, causing a flood.
- Vague scope.
- Researchers testing beyond scope to get a bigger reward.
- Not answering reports, which pushes people to publish.

## Exam notes

**Memorise**

- [ ] VDP versus bounty; coordinated versus full disclosure
- [ ] Scope and safe harbour

**Likely questions**

1. **What is safe harbour?**
   A promise not to pursue researchers who follow the program rules.
2. **What is coordinated disclosure?**
   Publishing details only after the vendor has had time to fix.
3. **Why are duplicate reports not rewarded?**
   The flaw is already known.
4. **Name three parts of a good report.**
   Reproduction steps, evidence and impact.
