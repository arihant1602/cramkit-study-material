---
title: "Software Configuration Management and SCM Tools"
summary: "Configuration items, baselines, change control, audits, version control and SCM tools."
---

# Software Configuration Management and SCM Tools

## The idea in plain language

**SCM** controls change so that everyone knows what the current product is, how it got there and how to rebuild it.

## Key terms

| Term | Meaning |
|---|---|
| Software configuration item (SCI) | Anything under control: code, SRS, design, tests, data, tools |
| Baseline | Reviewed and agreed version, changed only through formal change control |
| Repository | Store of SCIs and their history |
| Version / variant | Successive revision / parallel alternative |
| Release | Version delivered to users |

A **project database** holds items being worked on; approved items are moved into the protected repository as a baseline.

## SCM activities

1. **Identification** of items and naming.
2. **Version control**.
3. **Change control**.
4. **Configuration audit**.
5. **Status accounting** (reporting: what changed, who, when, what is affected).

## Change control process

```mermaid
flowchart TB
  A["Change request"] --> B["Evaluate: impact, cost, risk"] --> C{"Change control board"}
  C -- "reject" --> R["Record and inform"]
  C -- "approve" --> Q["Queue and assign"] --> D["Check out SCIs"] --> E["Make change"] --> F["Review and test"] --> G["Check in, new baseline"] --> H["Build and release"]
```

Check out and check in provide **access control** and **synchronisation**, so two people do not overwrite each other.

## Worked example: beta feedback

Beta testers say the messaging feature lacks read receipts.

| Step | Action |
|---|---|
| Request | Log CR-118 with evidence |
| Analysis | Affects message model, API, app screen; estimate 5 person-days |
| Decision | Board approves for next release |
| Implement | Branch, change, review |
| Verify | New tests plus messaging regression |
| Release | Tag version 1.4, update notes, tell testers |

Without control, people add changes informally, schedules slip and no one knows which build has what.

## Version numbering example

`2.3.1` = major 2 (breaking change), minor 3 (new feature), patch 1 (fix).

## Configuration audit

**Functional** audit: does the item do what was specified? **Physical** audit: is every item present, correct and documented? Did the technical review and SQA happen?

## Benefits during maintenance

Reproduce any released version, find which change caused a defect, roll back, and see all items affected by a change.

## SCM tools and version control

Tools keep the history, merge parallel work, build the product and record requests.

## Tool categories

| Purpose | Tools |
|---|---|
| Version control | Git, Subversion, Mercurial, Perforce |
| Hosting and review | GitHub, GitLab, Bitbucket |
| Change and issue tracking | Jira, Bugzilla |
| Build | Make, Maven, Gradle |
| CI/CD | Jenkins, GitHub Actions |
| Configuration of servers | Ansible, Puppet, Terraform |

## Centralised against distributed

| | Centralised (SVN) | Distributed (Git) |
|---|---|---|
| History | One server | Every clone has it |
| Offline commit | No | Yes |
| Branching | Heavier | Cheap |
| Access control | Simple | By hosting platform |

## Two ways to handle concurrent edits

- **Lock modify unlock**: one person edits at a time. Safe but blocks others; good for binary files.
- **Copy modify merge**: everyone edits; conflicts are merged. Usual for code.

## Branching strategies

| Strategy | Idea |
|---|---|
| Trunk based | Short lived branches into main, frequent integration |
| Feature branching | One branch per feature, merge via review |
| Git flow | main, develop, feature, release and hotfix branches |

```mermaid
flowchart LR
  M1["main v1.0"] --> M2["main"] --> M3["main v1.1"]
  M1 --> F1["feature: programmer 1"] --> M2
  M1 --> F2["feature: programmer 2"] --> M3
```

## Worked example: two programmers, one module

1. Both branch from `main`: `feat/p1-validation`, `feat/p2-export`.
2. Commit small changes, pull `main` daily and merge or rebase.
3. Open a pull request; the other reviews.
4. CI runs tests on the merged result.
5. If both edited the same lines, Git reports a **conflict**; resolve together, retest, commit.
6. Tag the release, for example `v1.1.0`.

```bash
git switch -c feat/p1-validation
git add module1.py
git commit -m "Validate order input"
git switch main
git pull
git merge feat/p1-validation
```

Alternative strategies for keeping two different versions of one module: separate **branches** (temporary), **feature flags** (both in main, switched at run time), or two **variants** built from configuration when both must ship.

## Handling frequent requirement changes

Link every commit to a change request, merge at least daily, require CI to pass before merge, protect `main`, baseline with tags, and keep requirements and tests in the same repository.

## Common mistakes

- Versioning code but not requirements and tests.
- Changing a baseline without approval.
- Confusing version control with SCM; version control is one part.
- Long lived branches that are painful to merge.
- Copying folders named `final_v2`.
- Committing secrets or build output.

## Exam notes

**Memorise**

- [ ] SCI, baseline, repository
- [ ] Five activities
- [ ] Change control steps
- [ ] Centralised against distributed
- [ ] Lock and merge models
- [ ] Trunk based and Git flow

**Likely questions**

1. **What is a baseline?**
   An agreed item changeable only through formal control.
2. **Role of the CCB?**
   Approve or reject changes.
3. **What is status accounting?**
   Reporting configuration status and history.
4. **What is a merge conflict?**
   Two changes to the same lines that cannot be combined automatically.
5. **Tag purpose?**
   Mark a release baseline.
