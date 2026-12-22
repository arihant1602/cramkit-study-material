---
title: "Specialized Process Models and the Unified Process"
summary: "Component based, formal methods and aspect oriented development, and the phases of the Unified Process."
---

# Specialized Process Models and the Unified Process

## The idea in plain language

Some projects have a special need: reuse ready made parts, prove correctness mathematically, or handle concerns like security that cut across the whole program. **Specialized models** address these. The **Unified Process** is a widely used object oriented framework built around use cases and architecture.

## Component based development

Build the system mostly by **assembling existing components** (commercial or open source) with clear interfaces.

```mermaid
flowchart LR
  A["Find candidate components"] --> B["Check fit and licence"] --> C["Design architecture"] --> D["Integrate"] --> E["Test as a whole"]
```

- **Good**: faster delivery, lower cost, proven parts.
- **Bad**: dependence on suppliers, mismatched interfaces, hidden defects and security holes.

## Formal methods model

Specify the system in mathematical notation (for example Z, B, VDM), then refine and verify.

- **Good**: removes ambiguity, finds contradictions early, allows proof.
- **Bad**: slow, costly, few trained people, hard to explain to customers.
- **Use**: rail signalling, medical devices, avionics.

The **cleanroom** approach uses formal specification plus statistical testing with the goal of preventing defects instead of debugging them out.

## Aspect oriented development

Some concerns affect many modules: logging, security, transactions. These are **crosscutting concerns**. Aspect oriented development writes each once as an **aspect** and weaves it into the places (join points) it applies.

| Term | Meaning |
|---|---|
| Aspect | Module holding one crosscutting concern |
| Join point | A point in execution where behaviour can be added |
| Pointcut | An expression selecting join points |
| Advice | The code run at those points |
| Weaving | Combining aspects with the base code |

## Unified Process (UP)

UP is **use case driven, architecture centric, iterative and incremental**. It is associated with UML. Rational Unified Process (RUP) is a commercial version.

### Phases

| Phase | Main question | Key products | Milestone |
|---|---|---|---|
| Inception | Is it worth doing? | Vision, key use cases, rough estimate, risks | Lifecycle objectives |
| Elaboration | Can we build it? | Most use cases, architecture baseline, plan | Lifecycle architecture |
| Construction | Build it | Code, tests, integrated increments | Initial operational capability |
| Transition | Give it to users | Beta release, training, fixes | Product release |
| Production | Run it | Support, defect and change reports | Ongoing |

The first four are the classic UP phases. Pressman adds **production** for operation.

```mermaid
flowchart LR
  I["Inception"] --> E["Elaboration"] --> C["Construction"] --> T["Transition"] --> P["Production"]
```

Each phase may contain several iterations. The five framework activities happen in every phase, in different amounts: modeling peaks in elaboration and construction work peaks in construction.

## Worked example 1: exam platform in UP

| Phase | Work | Weeks |
|---|---|---|
| Inception | Scope; actors student, faculty, admin; risk of peak load | 2 |
| Elaboration | Use cases "Take exam", "Generate paper"; prototype autosave; architecture | 4 |
| Construction | Three iterations: login and bank, exam and grading, reports | 12 |
| Transition | Pilot with one department, then all | 4 |
| Total | | 22 |

Five months is about 21.7 weeks, so phases must overlap slightly to fit.

## Worked example 2: a crosscutting concern without and with an aspect

Python decorators give the flavour of aspects: logging is written once and applied to many functions.

```python
def audited(fn):                      # the aspect
    def wrapper(*args):
        print("enter", fn.__name__)   # advice before
        result = fn(*args)
        print("exit", fn.__name__)    # advice after
        return result
    return wrapper

@audited
def submit_answer(q, choice):
    return f"saved Q{q}={choice}"

@audited
def publish_result(roll):
    return f"result sent to {roll}"

print(submit_answer(3, "B"))
print(publish_result("S101"))
```

Output:

```text
enter submit_answer
exit submit_answer
saved Q3=B
enter publish_result
exit publish_result
result sent to S101
```

Full aspect languages such as AspectJ choose join points with pointcuts instead of marking each function.

## Choosing among specialized models

| Need | Model |
|---|---|
| Short time, good libraries exist | Component based |
| Failure can kill | Formal methods |
| Security or logging everywhere | Aspect oriented |
| Object oriented system with evolving needs | Unified Process |

## Formal methods in small: a worked invariant

A cleanroom or formal team states what must never be false. For a bank account: $balance \ge 0$.

| Operation | Precondition | Effect | Invariant kept? |
|---|---|---|---|
| deposit(a) | $a > 0$ | $balance' = balance + a$ | yes, since both terms are not negative |
| withdraw(a) | $0 < a \le balance$ | $balance' = balance - a$ | yes, since $a \le balance$ |

Without the precondition on withdraw, the proof fails at once. That failure is found on paper, before any test.

## Component selection example

The exam platform needs sign in. Score three options from 1 to 5.

| Criterion (weight) | Library A | Service B | Write own |
|---|---|---|---|
| Fits university directory (0.4) | 5 | 3 | 4 |
| Cost and licence (0.3) | 5 | 2 | 3 |
| Security record and updates (0.3) | 4 | 5 | 2 |
| **Score** | **4.7** | **3.3** | **3.1** |

Library A: $0.4(5) + 0.3(5) + 0.3(4) = 4.7$. The scores are judgements; the value of the table is that they can be challenged.

## UP iterations and risk

UP puts risky work early. In elaboration, build the parts most likely to fail (peak load, autosave) as real, tested code: this is the **architectural baseline**, not a throwaway.

## Common mistakes

- Saying UP phases are the same as waterfall phases. Each UP phase includes requirements, design, code and test work.
- Listing only four framework activities as UP phases.
- Claiming formal methods remove the need for testing. The specification itself can be wrong.
- Forgetting licence and security checks on reused components.

## Exam notes

**Memorise**

- [ ] UP: use case driven, architecture centric, iterative, incremental
- [ ] Phases: inception, elaboration, construction, transition, (production)
- [ ] Aspect terms: join point, pointcut, advice, weaving

**Likely questions**

1. **In which UP phase is the architecture baselined?**
   Elaboration.
2. **What is a crosscutting concern?**
   A concern such as security that affects many modules.
3. **State a drawback of component based development.**
   Dependence on third party components and possible interface mismatch.
4. **When would you use formal methods?**
   For safety or security critical systems where ambiguity is unacceptable.
