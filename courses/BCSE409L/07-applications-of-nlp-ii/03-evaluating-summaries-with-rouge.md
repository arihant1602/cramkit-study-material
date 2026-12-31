---
title: "Evaluating Summaries with ROUGE"
summary: "ROUGE-1, ROUGE-2 and ROUGE-L with single and multiple references, and their limits."
---

# Evaluating Summaries with ROUGE

## The idea in plain language

**ROUGE** (Recall-Oriented Understudy for Gisting Evaluation) measures how much of a human reference summary the system summary covers.

## ROUGE-N

$$\text{ROUGE-N} = \frac{\sum_{refs} \sum_{g} \min(Count_{sys}(g), Count_{ref}(g))}{\sum_{refs} \sum_{g} Count_{ref}(g)}$$

This is the recall form. Precision divides by the system n-grams; $F_1$ combines the two. With several references, the formula above pools matches and totals over all of them. Some tools instead take the best single reference, so state your method.

## Worked example

System: "the city opened a new metro line today" (8 words).

- R1: "the city opened its new metro line on monday" (9 words)
- R2: "a new metro line opened in the city today" (9 words)

**ROUGE-1**

| Reference | Matching unigrams | Count | Recall | Precision |
|---|---|---|---|---|
| R1 | the, city, opened, new, metro, line | 6 | 6/9 = 0.667 | 6/8 = 0.75 |
| R2 | the, city, opened, a, new, metro, line, today | 8 | 8/9 = 0.889 | 1.0 |

Pooled recall $= (6+8)/(9+9) = 0.778$.

**ROUGE-2**

System bigrams (7): the city, city opened, opened a, a new, new metro, metro line, line today.

| Reference | Matching bigrams | Recall |
|---|---|---|
| R1 (8 bigrams) | the city, city opened, new metro, metro line | 4/8 |
| R2 (8 bigrams) | the city, a new, new metro, metro line | 4/8 |

Pooled ROUGE-2 recall $= 8/16 = 0.5$, precision $= 8/14 = 0.571$, $F_1 = 0.533$.

## ROUGE-L

Uses the **longest common subsequence** (words in the same order, gaps allowed).

- With R1: LCS = "the city opened new metro line", length 6. Recall 6/9, precision 6/8.
- With R2: LCS = "a new metro line today", length 5. Recall 5/9, precision 5/8.

R2 shares more words but in a different order, so ROUGE-L scores it lower.

```python
from collections import Counter

def ngrams(text, n):
    w = text.split()
    return Counter(tuple(w[i:i + n]) for i in range(len(w) - n + 1))

sys_out = "the city opened a new metro line today"
refs = ["the city opened its new metro line on monday",
        "a new metro line opened in the city today"]
for n in (1, 2):
    match = sum(sum((ngrams(sys_out, n) & ngrams(r, n)).values()) for r in refs)
    total = sum(sum(ngrams(r, n).values()) for r in refs)
    print(n, match, total, round(match / total, 3))
```

Output:

```text
1 14 18 0.778
2 8 16 0.5
```

## Other variants and metrics

| Metric | Idea |
|---|---|
| ROUGE-S | skip bigrams |
| METEOR | matches stems and synonyms |
| BERTScore | compares contextual embeddings |
| Human judgement | coherence, faithfulness, coverage |

## ROUGE versus BLEU

| | ROUGE | BLEU |
|---|---|---|
| Emphasis | recall | precision |
| Main use | summarization | translation |
| Length control | precision or F | brevity penalty |

## Limitations

ROUGE rewards word overlap, so a faithful paraphrase scores low and a summary with a flipped fact ("did not open") can still score high.

## Worked example with three references

System: "a transformer is a neural network based on attention" (8 bigrams).

| Reference | Bigrams | Matches |
|---|---|---|
| "a transformer is a model that relies on attention" | 8 | a transformer, transformer is, is a, on attention (4) |
| "a transformer is a deep neural network based on self attention" | 10 | a transformer, transformer is, is a, neural network, network based, based on (6) |
| "transformers use attention instead of recurrence" | 5 | none (0) |

$$\text{ROUGE-2} = \frac{4+6+0}{8+10+5} = \frac{10}{23} = 0.435$$

The third reference is a valid description in different words, and it pulls the score down.

## Common mistakes

- Dividing by the system length when recall is asked.
- Not clipping repeated n-grams.
- Forgetting that $n$ words give $n-1$ bigrams.

## Exam notes

**Memorise**

- ROUGE-N formula, ROUGE-L by LCS.

**Likely questions**

1. *Compute ROUGE-2 with several references.* List bigrams, count matches per reference, pool.
2. *Why is ROUGE recall oriented?* A summary should cover the reference content.
3. *One weakness?* Ignores meaning.
