---
title: "fastText Word Embeddings"
summary: "Character n-gram embeddings, how they handle unseen words, training and comparison."
---

# fastText Word Embeddings

## The idea in plain language

Word2vec treats every word as an unbreakable symbol. **fastText** also looks **inside** the word: each word is represented by its character n-grams, so words that share parts share information.

## Representation

Add boundary markers `<` and `>`, take all n-grams (usually lengths 3 to 6), plus the whole word as a special token.

For `where` with $n = 3$: `<wh, whe, her, ere, re>` and the token `<where>`. The marker makes `<her>` (the word *her*) different from `her` inside `where`.

The word vector is the sum of its n-gram vectors:

$$v_w = \sum_{g \in G_w} z_g$$

and the score of a word with a context word is $s(w, c) = \sum_{g \in G_w} z_g \cdot v_c$.

## Architecture

```mermaid
flowchart LR
  W["Centre word"] --> G["Character n-grams and whole word"]
  G --> E["N-gram embedding table (hashed)"]
  E --> S["Sum"]
  S --> P["Skip-gram with negative sampling"]
  P --> C["Context word vectors"]
```

Training is skip-gram with negative sampling (CBOW is also possible). The only change is that the centre word vector is a sum, so the gradient is applied to every n-gram in it. N-grams are **hashed** into a fixed number of buckets to limit memory.

## Worked example: shared pieces

```python
def ngrams(word, lo, hi):
    x = f"<{word}>"
    return [x[i:i + n] for n in range(lo, hi + 1)
            for i in range(len(x) - n + 1)]

print(ngrams("where", 3, 3))
print(len(ngrams("where", 3, 6)))
print(ngrams("playing", 3, 3))
print(ngrams("plays", 3, 3))
print(sorted(set(ngrams("playing", 3, 6)) & set(ngrams("plays", 3, 6))))
```

Output:

```text
['<wh', 'whe', 'her', 'ere', 're>']
14
['<pl', 'pla', 'lay', 'ayi', 'yin', 'ing', 'ng>']
['<pl', 'pla', 'lay', 'ays', 'ys>']
['<pl', '<pla', '<play', 'lay', 'pla', 'play']
```

The six shared n-grams pull the vectors of `playing` and `plays` together.

## Unseen words

For a word never seen, such as `replaying`, sum the vectors of its known n-grams. Word2vec has nothing to return.

## Comparison

| | Word2vec | fastText | Contextual (BERT) |
|---|---|---|---|
| Unit | word | character n-grams | subwords in context |
| Unseen words | no vector | built from n-grams | handled by subwords |
| Vector depends on sentence | no | no | yes |
| Morphologically rich languages | weak | good | good |
| Memory | moderate | larger | very large |
| Speed | fast | fast | slow |

## Advantages and limitations

**Advantages:** handles rare and misspelled words, captures prefixes and suffixes, cheap to train, pretrained vectors exist for many languages.

**Limitations:** still one vector per word regardless of context; spelling similarity can mislead (`cat` and `catalogue` share n-grams); hashing causes collisions; larger model size.

The fastText library also offers a fast **text classifier** that averages word and word n-gram vectors and applies a linear layer.

## Training objective

For each (centre word $w$, context word $c$) pair with negatives $n_1 \ldots n_k$:

$$L = -\ln \sigma(s(w,c)) - \sum_{i=1}^{k} \ln \sigma(-s(w,n_i))$$

Because $s(w,c) = \sum_g z_g \cdot v_c$, the gradient for every n-gram of $w$ is the same:

$$\frac{\partial L}{\partial z_g} = (\sigma(s(w,c)) - 1) v_c + \sum_i \sigma(s(w,n_i)) v_{n_i}$$

So one training example teaches all the pieces at once, and a rare word borrows what frequent words already taught its n-grams.

## Worked example: composing a vector

Suppose `<ca`, `cat`, `at>` and the whole word `<cat>` have vectors (0.2, 0.1), (0.4, 0.3), (0.1, 0.2) and (0.3, 0.4). Then $v_{cat} = (1.0, 1.0)$. For the unseen word `cats`, the known n-grams `<ca` and `cat` still contribute $(0.6, 0.4)$, together with whatever is stored for `ats` and `ts>`.

## Common mistakes

- Forgetting the boundary markers.
- Averaging whole words only, which is word2vec.
- Claiming fastText disambiguates word senses.

## Exam notes

**Memorise**

- Sum of n-gram vectors, boundary markers, OOV handling.

**Likely questions**

1. *Explain fastText architecture and training.* N-grams, sum, SGNS; draw the diagram.
2. *How does it improve on word2vec?* Subword information for rare and unseen words.
3. *List the 3-grams of "apple".* `<ap, app, ppl, ple, le>`.
