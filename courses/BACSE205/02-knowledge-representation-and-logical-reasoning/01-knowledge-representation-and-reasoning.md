---
title: "Knowledge Representation and Reasoning"
summary: "Knowledge based agents, representation schemes such as logic, semantic networks, frames and rules, and what entailment, soundness and completeness mean."
---

# Knowledge Representation and Reasoning

A **knowledge-based agent** keeps facts about the world in an explicit form and **reasons** over them to reach new facts and choose actions.

- **Knowledge representation:** how facts are written down so a program can use them.
- **Reasoning (inference):** deriving new statements from the stored ones.

---

## 1. The Knowledge-Based Agent

```mermaid
flowchart LR
    P["Percept"] -->|TELL| KB[("Knowledge base")]
    KB --> IE["Inference engine"]
    IE -->|ASK| A["Action"]
    A -->|TELL what was done| KB
```

| Part | Role |
| :--- | :--- |
| **Knowledge base (KB)** | Set of sentences in a formal language |
| **Inference engine** | Domain-independent procedure that derives sentences |
| **TELL** | Add a sentence |
| **ASK** | Query what follows |

**Declarative** approach: tell the system what is true and let inference work out what to do. **Procedural** approach: write the behaviour directly as code.

---

## 2. A Logic Has Three Things

| Part | Meaning |
| :--- | :--- |
| **Syntax** | Which strings are sentences |
| **Semantics** | When a sentence is true in a possible world (a **model**) |
| **Inference rules** | How to derive sentences from sentences |

### Entailment and derivation

$$\alpha \models \beta \quad \text{means: in every model where } \alpha \text{ is true, } \beta \text{ is true}$$

$$KB \vdash_i \alpha \quad \text{means: procedure } i \text{ can derive } \alpha \text{ from } KB$$

| Property | Meaning |
| :--- | :--- |
| **Sound** | Derives only entailed sentences |
| **Complete** | Derives every entailed sentence |

**Deduction theorem:** $KB \models \alpha$ exactly when $KB \Rightarrow \alpha$ is valid. Equivalently, $KB \wedge \lnot\alpha$ is unsatisfiable. Resolution uses the second form.

---

## 3. Representation Schemes

| Scheme | Unit of knowledge | Strength | Weakness |
| :--- | :--- | :--- | :--- |
| **Propositional logic** | True/false symbols | Simple, decidable | No objects, no generalisation |
| **First-order logic** | Objects and relations with quantifiers | Very expressive | Entailment only semi-decidable |
| **Production rules** | IF condition THEN action | Easy to write and explain | Conflicts among rules |
| **Semantic networks** | Nodes and labelled links | Visual, inheritance | Weak formal meaning |
| **Frames** | Object with slots and defaults | Groups related facts | Hard for general logic |
| **Scripts** | Stereotyped event sequences | Expectations about events | Rigid |
| **Ontologies** | Concepts and relations of a domain | Shared vocabulary | Costly to build |

### A good representation has

- **Representational adequacy:** can express what is needed.
- **Inferential adequacy:** can derive new knowledge.
- **Inferential efficiency:** can do so fast enough.
- **Acquisitional efficiency:** new knowledge is easy to add.

### Types of knowledge

| Type | Example |
| :--- | :--- |
| Declarative | Delhi is the capital of India |
| Procedural | How to sort a list |
| Heuristic | Check the fuse first when a device is dead |
| Meta-knowledge | Knowing which source to trust |

---

## 4. Worked Example 1: Semantic Network with Inheritance

```mermaid
flowchart LR
    Canary -->|is a| Bird
    Penguin -->|is a| Bird
    Bird -->|is a| Animal
    Bird -->|can| Fly["fly"]
    Penguin -->|cannot| Fly
    Canary -->|colour| Yellow
    Animal -->|can| Breathe["breathe"]
```

**Query: can a canary breathe?** Canary, then Bird, then Animal, which can breathe. **Yes**, inherited.

**Query: can a penguin fly?** Penguin has its own link "cannot fly". The **most specific** fact overrides the inherited default. **No.**

## 5. Worked Example 2: The Same Facts as a Frame

| Frame | Slot | Value |
| :--- | :--- | :--- |
| `Bird` | is-a | Animal |
| `Bird` | can-fly | yes (default) |
| `Penguin` | is-a | Bird |
| `Penguin` | can-fly | no (override) |

Lookup rule: check the frame's own slot first; if absent, follow `is-a` upward.

In **first-order logic** the default is harder. Writing $\forall x\, Bird(x) \Rightarrow CanFly(x)$ together with $\lnot CanFly(Tux)$ and $Bird(Tux)$ is a **contradiction**. One needs $\forall x\, Bird(x) \wedge \lnot Penguin(x) \Rightarrow CanFly(x)$, or a non-monotonic logic.

---

## 6. Reasoning Styles

| Style | From | To | Guaranteed |
| :--- | :--- | :--- | :---: |
| **Deduction** | All men are mortal; Ravi is a man | Ravi is mortal | Yes |
| **Induction** | Many swans seen are white | All swans are white | No |
| **Abduction** | Grass is wet; rain makes grass wet | It rained | No |

- Logic in this module is **deductive**.
- Machine learning (Modules 3 and 4) is largely **inductive**.
- **Monotonic** logic: adding facts never removes conclusions. Default reasoning is non-monotonic.

## 7. Common Mistakes

- Confusing $\models$ (truth in all models) with $\vdash$ (derivation by a procedure).
- Confusing $\models$ with the connective $\Rightarrow$.
- Calling abduction a sound rule. Wet grass may be due to a sprinkler.
- Thinking a more expressive language is always better. Reasoning gets harder.

## Exam notes

**Memorise**

- KB, inference engine, TELL, ASK.
- Entailment, soundness, completeness.
- Deduction, induction, abduction.

**Likely questions**

1. **What is a knowledge-based agent?** One that stores sentences and infers actions from them.
2. **Differentiate soundness and completeness.** Only true consequences versus all true consequences.
3. **Semantic network versus frame?** Links between concept nodes versus records of slots; both support inheritance.
4. **What is monotonicity?** If $KB \models \alpha$ then $KB \wedge \beta \models \alpha$.
