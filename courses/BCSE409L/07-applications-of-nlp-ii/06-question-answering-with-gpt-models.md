---
title: "Question Answering Systems Using GPT Models"
summary: "Autoregressive generation, prompting, decoding settings, retrieval augmented generation, bias and safety."
---

# Question Answering Systems Using GPT Models

## The idea in plain language

A **GPT** (generative pretrained transformer) model predicts the next token again and again. Give it a question as text and it writes the answer.

## How it works

- A **decoder only** transformer with masked self-attention: each position sees only earlier ones.
- **Pretraining:** next token prediction on very large text.
- **Instruction tuning** and **human feedback** make it follow requests.

$$P(\text{answer} \mid \text{prompt}) = \prod_t P(a_t \mid \text{prompt}, a_{<t})$$

## Ways to use it

| Method | Description |
|---|---|
| Zero shot | ask directly |
| Few shot | include example question answer pairs in the prompt |
| Fine tuning | train further on domain QA pairs |
| Retrieval augmented generation (RAG) | retrieve passages and put them in the prompt |

## Retrieval augmented generation

```mermaid
flowchart LR
  Q["Question"] --> R["Retriever over documents"]
  R --> P["Prompt: instructions, passages, question"]
  P --> G["GPT model"]
  G --> A["Answer with citations"]
```

Example prompt:

```text
Answer using only the context. If the answer is not there, say you do not know.
Context: [1] Assignment 2 is due on 14 March.
Question: When is assignment 2 due?
Answer:
```

Expected output: "14 March [1]."

RAG gives current, private facts without retraining, and reduces but does not remove **hallucination**.

## Decoding settings

Temperature $T$ rescales scores before softmax: $p_i \propto e^{z_i / T}$.

For scores $(2, 1, 0)$:

| $T$ | Probabilities |
|---|---|
| 0.5 | 0.867, 0.117, 0.016 |
| 1.0 | 0.665, 0.245, 0.090 |
| 2.0 | 0.506, 0.307, 0.186 |

Low temperature gives focused, repeatable answers, which suits factual QA. **Top-k** and **top-p** limit sampling to the likely tokens.

## Problems and controls

| Problem | Detection | Mitigation |
|---|---|---|
| Hallucination | check claims against sources | RAG, citations, allow "I do not know" |
| Social bias | counterfactual tests (swap names or genders and compare), bias benchmarks | curated data, instructions, output filtering, rephrasing |
| Unsafe or private content | moderation classifiers | input and output filters, access control |
| Prompt injection | instructions hidden in retrieved text | treat documents as data, limit permissions |
| Outdated knowledge | date checks | retrieval |

In hiring, law and education: keep a human decision maker, log answers, audit by group, avoid sensitive attributes, and tell users they are talking to software.

```mermaid
flowchart TD
  A["User question"] --> B["Input filter"]
  B --> C["Retrieve and generate"]
  C --> D["Check: grounded, unbiased, safe"]
  D -- pass --> E["Answer"]
  D -- fail --> F["Rephrase, refuse or send to a person"]
```

## Comparison

| | Extractive BERT QA | GPT based QA |
|---|---|---|
| Answer | span copied from passage | free text |
| Needs passage | yes | no, but better with one |
| Hallucination | rare | possible |
| Multi-step explanation | no | yes |
| Cost | low | high |

## Evaluation

Exact match and F1 for short answers; faithfulness to sources, relevance and human judgement for long ones.

## Prompting styles compared

```text
Zero shot:   Q: What is the capital of Kerala?  A:
Few shot:    Q: Capital of Goa?  A: Panaji
             Q: Capital of Kerala?  A:
```

Few shot examples show the expected format (a single name, no sentence). No weights change: the examples only condition the next token prediction. **Chain of thought** prompting asks the model to reason step by step and helps with multi step questions, though the stated reasoning is not guaranteed to be how the answer was produced.

## Common mistakes

- Treating the model as a database of facts.
- Using high temperature for factual answers.
- Assuming retrieval guarantees correctness.

## Exam notes

**Memorise**

- Decoder only, next token prediction, RAG flow, bias controls.

**Likely questions**

1. *How would you build a student helpdesk with GPT?* RAG over official documents, strict prompt, citations, escalation.
2. *How to detect and mitigate bias?* Counterfactual testing, filtering, rephrasing, human oversight.
3. *GPT versus BERT for QA?* Generative versus extractive.
