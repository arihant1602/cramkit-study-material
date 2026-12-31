---
title: "Vector Space Representation"
summary: "Bag of words, term-document matrices, TF, IDF, TF-IDF and cosine similarity with a worked example."
---

# Vector Space Representation

## The idea in plain language

Turn each document into a list of numbers, one per vocabulary word. Documents with similar words point in similar directions, so we can compare, rank and classify them.

## Representations

| Representation | Entry | Keeps order |
|---|---|---|
| One-hot | 1 for one word | no |
| Bag of words | count of each word | no |
| TF-IDF | weighted count | no |
| Embeddings | dense learned values | partly |

## TF-IDF

| Quantity | Formula |
|---|---|
| Term frequency | $tf_{t,d}$ = count of $t$ in $d$ (variants: divide by document length, or $1 + \log_{10} count$) |
| Document frequency | $df_t$ = number of documents containing $t$ |
| Inverse document frequency | $idf_t = \log_{10}(N / df_t)$ |
| Weight | $w_{t,d} = tf_{t,d} \times idf_t$ |

A word in every document has $idf = 0$: it cannot tell documents apart. Always state the variant and log base you use.

## Worked example

- D1: "solar panels generate clean energy energy"
- D2: "wind turbines generate clean energy"
- D3: "the team won the final match"

$N = 3$. Words in two documents (generate, clean, energy): $idf = \log_{10} 1.5 = 0.1761$. Words in one: $idf = \log_{10} 3 = 0.4771$.

| Term | D1 tf | D2 tf | df | idf | D1 weight | D2 weight |
|---|---|---|---|---|---|---|
| solar | 1 | 0 | 1 | 0.4771 | 0.4771 | 0 |
| panels | 1 | 0 | 1 | 0.4771 | 0.4771 | 0 |
| generate | 1 | 1 | 2 | 0.1761 | 0.1761 | 0.1761 |
| clean | 1 | 1 | 2 | 0.1761 | 0.1761 | 0.1761 |
| energy | 2 | 1 | 2 | 0.1761 | 0.3522 | 0.1761 |
| wind | 0 | 1 | 1 | 0.4771 | 0 | 0.4771 |
| turbines | 0 | 1 | 1 | 0.4771 | 0 | 0.4771 |

## Cosine similarity

$$\cos(a,b) = \frac{\sum a_i b_i}{\sqrt{\sum a_i^2}\sqrt{\sum b_i^2}}$$

Dot product of D1 and D2 $= 0.1761^2 + 0.1761^2 + 0.3522 \times 0.1761 = 0.1240$. Lengths $0.8008$ and $0.7405$.

$$\cos(D1, D2) = \frac{0.1240}{0.8008 \times 0.7405} = 0.209$$

$\cos(D1, D3) = 0$: no shared words. So D1 and D2 are on the same topic and D3 is not. With raw counts D1 and D2 give 0.632; IDF lowers it because the shared words are common across the collection.

```python
import math
docs = ["solar panels generate clean energy energy",
        "wind turbines generate clean energy",
        "the team won the final match"]
toks = [d.split() for d in docs]
vocab = sorted({w for d in toks for w in d})
df = {w: sum(w in d for d in toks) for w in vocab}
vec = [[d.count(w) * math.log10(len(docs) / df[w]) for w in vocab] for d in toks]

def cos(a, b):
    return sum(x * y for x, y in zip(a, b)) / (math.hypot(*a) * math.hypot(*b))

print(round(cos(vec[0], vec[1]), 3), round(cos(vec[0], vec[2]), 3))
```

Output:

```text
0.209 0.0
```

## Limitations

- Word order and negation are lost: "dog bites man" equals "man bites dog".
- Synonyms are unrelated dimensions.
- Vectors are long and sparse.

## TF variants change the numbers

D1: "rice is a great crop", D2: "wheat is a winter crop", D3: "farmers grow rice and more rice with water". For `rice`, $df = 2$ and $idf = \log_{10} 1.5 = 0.176$.

| Variant | D1 | D2 | D3 |
|---|---|---|---|
| Raw count × idf | 0.176 | 0 | 0.352 |
| Count divided by length × idf | 0.035 | 0 | 0.044 |
| $(1 + \log_{10} count)$ × idf | 0.176 | 0 | 0.229 |

All rank D3 first, but by different margins.

## Common mistakes

- Using $tf$ counts in the $df$ column.
- Mixing natural log and log base 10.
- Forgetting the square roots in the cosine denominator.

## Exam notes

**Memorise**

- TF-IDF and cosine formulas.

**Likely questions**

1. *Compute TF, IDF, TF-IDF and similarity.* Show df, idf, vectors, then cosine and interpret.
2. *Why IDF?* To down weight words that appear everywhere.
3. *Limits of bag of words?* Order, synonyms, context.
