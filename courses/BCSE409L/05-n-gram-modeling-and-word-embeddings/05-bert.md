---
title: "BERT"
summary: "Transformer encoder, self-attention, input representation, pretraining objectives and fine tuning."
---

# BERT

## The idea in plain language

Word2vec gives `bank` one vector. **BERT** (Bidirectional Encoder Representations from Transformers) reads the whole sentence and gives each occurrence its own vector, using words on **both** sides.

## Self-attention

Each token is projected into a **query** $q$, **key** $k$ and **value** $v$. Its new vector is a weighted average of all values:

$$\text{Attention}(Q,K,V) = \text{softmax}\left(\frac{QK^\top}{\sqrt{d_k}}\right) V$$

The division by $\sqrt{d_k}$ keeps dot products from growing with dimension. **Multi-head** attention runs several of these in parallel and concatenates them.

### Worked example

Three tokens with $x_1 = (1,0)$, $x_2 = (0,1)$, $x_3 = (1,1)$, and $Q = K = V = X$ for simplicity, $d_k = 2$.

| Token | Scores $/\sqrt2$ | Attention weights | New vector |
|---|---|---|---|
| 1 | 0.707, 0, 0.707 | 0.401, 0.198, 0.401 | (0.802, 0.599) |
| 2 | 0, 0.707, 0.707 | 0.198, 0.401, 0.401 | (0.599, 0.802) |
| 3 | 0.707, 0.707, 1.414 | 0.248, 0.248, 0.503 | (0.752, 0.752) |

## Architecture

```mermaid
flowchart TD
  A["Token, segment and position embeddings"] --> B["Multi-head self-attention"]
  B --> C["Add and layer norm"]
  C --> D["Feed forward"]
  D --> E["Add and layer norm"]
  E --> F["Repeat for L layers"]
  F --> G["Contextual vector per token"]
```

| Model | Layers | Hidden size | Heads | Parameters |
|---|---|---|---|---|
| BERT base | 12 | 768 | 12 | about 110 million |
| BERT large | 24 | 1024 | 16 | about 340 million |

The maximum input is 512 subword tokens.

## Input representation

```text
tokens:   [CLS] the boy sat [SEP] he was tired [SEP]
segment:    A    A   A   A    A    B   B    B    B
position:   0    1   2   3    4    5   6    7    8
```

The tokenizer is **WordPiece**: rare words split into pieces such as `play ##ing`. The `[CLS]` vector is used for sentence level tasks.

## Pretraining

| Objective | What happens |
|---|---|
| Masked language modelling | 15% of tokens chosen: 80% become `[MASK]`, 10% a random token, 10% unchanged; predict the originals |
| Next sentence prediction | is sentence B the real continuation of A? |

No labels are needed beyond the raw text (**self-supervision**).

## Fine tuning

| Task | Head on top |
|---|---|
| Sentiment, classification | linear layer on `[CLS]` |
| NER, POS, chunking | linear layer on each token |
| Extractive QA | start and end scores for each passage token |
| Sentence pair (entailment) | `[CLS]` of A `[SEP]` B |

## Why it helps sentiment

"The camera is sharp but the battery dies fast": attention links `dies` to `battery` and `sharp` to `camera`, and `but` signals contrast. A bag of words model sees only the words.

## Variants and relatives

| Model | Difference |
|---|---|
| RoBERTa | more data and training, no next sentence task |
| ALBERT | shared and factorised parameters |
| DistilBERT | smaller distilled model |
| Multilingual BERT | one model for many languages |

| | BERT | GPT |
|---|---|---|
| Type | encoder | decoder |
| Reads | both directions | left to right |
| Trained to | fill masked words | predict next word |
| Good at | understanding tasks | generating text |

## Limitations

Fixed input length, heavy compute, not designed to generate long text, inherits biases, and hard to interpret.

## Masked language modelling: example

Input: "she [MASK] the letter yesterday". The model outputs a distribution over the vocabulary at the masked position, say posted 0.5, wrote 0.3, read 0.1. If the original word was `posted`, the loss is $-\ln 0.5 = 0.693$. The word `yesterday` on the right helps it prefer a past tense form, which a left to right model could not use at this point.

## Common mistakes

- Saying BERT reads left to right and then right to left. Self-attention sees all positions at once.
- Using BERT as a free text generator.
- Forgetting position embeddings: attention alone ignores order.

## Exam notes

**Memorise**

- Attention formula, three embeddings, MLM percentages, fine tuning heads.

**Likely questions**

1. *Why is BERT better than word2vec for context?* Each token vector depends on the whole sentence.
2. *Explain masked language modelling.* As in the table.
3. *How is BERT used for classification?* Add a head on `[CLS]` and fine tune.
