---
title: "Software Configuration Management"
summary: "Configuration items, baselines, the repository, and the SCM process of identification, version and change control, audit and reporting."
---

# Software Configuration Management

## The idea in plain language

Many people change many files. Without control you lose work, ship the wrong version and cannot reproduce a bug. **SCM** is the discipline of controlling change to software work products throughout their life.

## Why change happens

New business conditions, new customer needs, reorganisation, and budget or schedule changes. **Change is certain; chaos is optional.**

## Key terms

| Term | Meaning |
|---|---|
| SCI (software configuration item) | Anything under control: code, document, test, data, tool version |
| Baseline | A formally reviewed and agreed set of items; changes only through formal change control |
| Version | A particular revision of an item |
| Variant | Versions existing side by side (Android and iOS builds) |
| Release | A version given to users |
| Repository | Central store of items and their history |

```mermaid
flowchart LR
  W["Work in progress"] --> R["Review"] --> B["Baseline in repository"] --> CR["Change request"] --> W
```

### Elements of an SCM system

Component (tools and file system), process (procedures), construction (build tools) and human (roles).

## SCM process

| Task | What is done |
|---|---|
| Identification | Name items and their relations |
| Version control | Manage versions and branches |
| Change control | Request, evaluate, approve, implement |
| Configuration audit | Check the item matches the change and the standard |
| Status reporting | Tell everyone what changed, who, when, and what else is affected |

## Change control flow

```mermaid
flowchart TD
  A["Need for change"] --> B["Change request"] --> C["Impact evaluation and change report"] --> D{"Change control authority decides"}
  D -->|"rejected"| E["Inform requester"]
  D -->|"approved"| F["Engineering change order"] --> G["Check out item"] --> H["Make change and review"] --> I["Test and audit"] --> J["Check in, new baseline"] --> K["Report status"]
```

- **CCB / CCA**: change control board or authority that approves.
- **ECO**: engineering change order, describes the change and constraints.
- **Check out and check in**: access and synchronisation control so two people do not overwrite each other.

## Configuration audit

Two parts: a **technical review** of the change, and a **configuration audit** asking: was the ECO done? Were related items updated (documents, tests)? Were standards followed? Is the change marked with date and author?

## Version control with Git

```text
git switch -c feature/coupon      create a branch
git add price.py
git commit -m "Add coupon rule"
git switch main
git merge feature/coupon
git tag -a v1.2.0 -m "Release 1.2.0"
```

| Strategy | Idea |
|---|---|
| Trunk based | Small short branches, merge daily |
| Git flow | Long lived develop and release branches |

**Semantic versioning** MAJOR.MINOR.PATCH: breaking change, new compatible feature, bug fix.

Tools: Git, Subversion (version control); Jenkins, GitHub Actions (build); Ansible, Docker (environment).

## Worked example 1: SCM plan for the exam platform

| Item | ID scheme | Baseline point |
|---|---|---|
| Requirements document | SRS-v1.0 | Scope sign off |
| Source code | Git tags v0.1, v1.0 | Each release |
| Database schema | migration files 001, 002 | Design approval |
| Test cases | TC-set v1.0 | Before pilot |

Change request: "Add negative marking". Impact: grading service, marks report, tests TC3 to TC7. Decision by a board of faculty representative, lead developer and exam office. Implement on a branch, review, run regression, merge, tag v1.1.0.

## Worked example 2: semantic versioning

Current 2.4.1. A bug fix gives 2.4.2; a new optional feature gives 2.5.0; removing an API gives 3.0.0.

## The five SCM questions

| Question | Task that answers it |
|---|---|
| How are items identified and organised? | Identification |
| How are versions handled before and after release? | Version control |
| Who approves and prioritises changes? | Change control |
| How do we know changes were made properly? | Audit |
| How are others told? | Status reporting |

## Merge conflict in brief

Two people change the same line on different branches. The tool cannot choose, so it marks the conflict and a person decides, then tests. Small, frequent merges keep conflicts small.

## Continuous integration as SCM

```mermaid
flowchart LR
  C["Commit"] --> B["Build"] --> T["Tests"] --> A["Artifact with version number"] --> R["Release or reject"]
```

Every artifact can be traced to the commit that produced it, which answers "which code is running in production?".

## Common mistakes

- Treating SCM as only Git. It includes change control and audits.
- Changing a baselined item without a request.
- Storing secrets or build output in the repository.
- No tag on releases, so bugs cannot be reproduced.

## Exam notes

**Memorise**

- [ ] SCI, baseline, repository
- [ ] Five SCM tasks
- [ ] Change control flow, CCB, ECO

**Likely questions**

1. **What is a baseline?**
   An agreed, reviewed version that can only be changed through formal control.
2. **List SCM process tasks.**
   Identification, version control, change control, auditing, status reporting.
3. **What does the CCB do?**
   Approves or rejects change requests after impact analysis.
4. **Version versus variant?**
   Versions follow one another over time; variants exist at the same time for different needs.
