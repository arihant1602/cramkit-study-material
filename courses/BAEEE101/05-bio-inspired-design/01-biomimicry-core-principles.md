---
title: "Introduction to Biomimicry and Core Principles"
summary: "What biomimicry is, the levels of imitation, nature's design principles, the design process and its limits."
---

# Introduction to Biomimicry and Core Principles

Living things have been solving engineering problems for about 3.8 billion years: how to fly, stick, stay cool, repair damage and save energy. **Biomimicry** studies those solutions and borrows the **principle** behind them.

The word comes from the Greek *bios* (life) and *mimesis* (imitation). Janine Benyus popularised it with the 1997 book *Biomimicry: Innovation Inspired by Nature*.

## 1. Definition and related words

**Biomimicry** (biomimetics) is design that learns from biological forms, processes and systems to solve human problems.

| Term | Meaning | Example |
| :--- | :--- | :--- |
| Biomimicry, biomimetics | Imitate the working principle | Velcro |
| Bio-inspired design | Broader: any idea taken from biology | Neural networks |
| Bionics | Often machines that replace or extend body parts | Prosthetic hand |
| Bio-utilisation | Use the organism or its material itself | Wooden beam, silk |
| Biomorphism | Copies only the look | A leaf shaped roof that works like any roof |

Using wood is not biomimicry. Copying **how** wood arranges fibres to resist load is.

## 2. Nature as model, measure and mentor

- **Model:** copy its designs and processes.
- **Measure:** use ecological standards to judge whether a design is right.
- **Mentor:** value nature for what we can learn, not only for what we can take.

## 3. Three levels of imitation

| Level | What is copied | Example | Question asked |
| :--- | :--- | :--- | :--- |
| Form | Shape or surface | Kingfisher beak shaping the nose of the Shinkansen 500 series train | What shape does it use? |
| Process | How it is made or behaves | Shell-like assembly at room temperature | How does it make or do this? |
| Ecosystem | How parts work together | Industrial park where one plant's waste is another's input | How does it fit the whole? |

A design can work at more than one level. Deeper levels usually give more sustainable results.

## 4. Core principles (nature's patterns)

| Nature's pattern | Engineering meaning |
| :--- | :--- |
| Runs on sunlight | Prefer renewable energy |
| Uses only the energy it needs | Design for efficiency |
| Fits form to function | Put material only where stress is |
| Recycles everything | Close material loops, no waste |
| Rewards cooperation | Modular, mutually useful parts |
| Banks on diversity | Redundancy gives resilience |
| Demands local expertise | Use local materials and conditions |
| Curbs excess from within | Feedback control |
| Uses the power of limits | Turn constraints into design drivers |

A further useful idea: living things make strong materials **at ambient temperature and pressure**, in water, while industry often uses furnaces and harsh chemicals.

**Hierarchical structure:** bone, wood and shell get their properties from structure at many scales, from molecules up to the whole part.

## 5. The design process

```mermaid
flowchart LR
    A["Define the problem as a function"] --> B["Biologize: how does nature do this?"]
    B --> C["Discover organisms"] --> D["Abstract the principle"]
    D --> E["Emulate in a design"] --> F["Evaluate and refine"]
    F --> A
```

| Approach | Starts from | Example |
| :--- | :--- | :--- |
| Problem driven (top down) | An engineering need | Need to cool a building, study termites |
| Solution driven (bottom up) | A biological observation | Notice burrs sticking, invent a fastener |

The key step is **abstraction**: describe the principle without biological words. "Gecko feet have millions of fine hairs" becomes "very many tiny flexible contacts add up to a large adhesive force".

## 6. Worked examples

### Example 1: function first

| Problem | Function | Natural model | Principle | Design |
| :--- | :--- | :--- | :--- | :--- |
| Dirty glass facades | Stay clean | Lotus leaf | Micro bumps and wax make drops roll off with the dirt | Self cleaning paint |
| Noisy train entering tunnel | Move between media smoothly | Kingfisher beak | Gradual change of cross section | Long pointed nose |
| Ship hull drag and fouling | Reduce drag, resist growth | Shark skin | Fine riblets along the flow | Riblet films |
| Removable strong adhesive | Stick and release | Gecko toe | Many fine hairs, weak forces added up | Dry adhesive pads |

### Example 2: why many small contacts help

Split one round contact into $n$ smaller ones with the same total area. In a simple contact mechanics model (JKR theory with size scaled tips), the total pull off force grows as $\sqrt{n}$. So 100 contacts give about 10 times, and 10 000 give about 100 times the force of one. This is why gecko toes end in enormous numbers of fine hairs.

### Example 3: material only where needed

A solid circular shaft and a hollow one with inner diameter 0.6 of the outer have torsional stiffness in the ratio $1 : (1 - 0.6^4) = 1 : 0.870$, while the hollow one uses only $1 - 0.6^2 = 64\%$ of the material. Bamboo and many bones are hollow for the same reason.

## 7. Benefits and limits

| Benefits | Limits |
| :--- | :--- |
| New ideas outside habit | Biology is complex and only partly understood |
| Often saves energy and material | Copying shape without principle fails |
| Supports sustainability | Hard or costly to manufacture fine structures |
| Links disciplines | Evolution finds "good enough", not the optimum for our goal |

A bio-inspired design is **not automatically** green. Velcro is usually made of synthetic plastics.

## 8. Common mistakes

- Calling any natural material "biomimicry".
- Copying appearance only.
- Scaling up without checking physics: forces that matter for an insect may not matter for a car.

## Exam notes

**Memorise:** definition, Benyus, three levels, the design loop, at least four principles.

**Likely questions**

1. **Define biomimicry.** Design that learns from and imitates nature's forms, processes and systems.
2. **Name the three levels.** Form, process, ecosystem.
3. **Problem driven against solution driven?** Need first versus biological discovery first.
4. **Give two examples.** Velcro from burrs; train nose from kingfisher.
5. **Why is abstraction needed?** It turns a biological fact into a transferable engineering principle.
