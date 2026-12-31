---
title: "Text Normalization"
summary: "Cleaning, tokenization with regular expressions, case folding, lemmatization, stop words and byte pair encoding."
---

# Text Normalization

## The idea in plain language

Raw text is messy: capitals, contractions, emojis, several spellings of the same thing. **Normalization** converts text into a standard form so that items meaning the same thing are counted together.

## Usual steps

| Step | Example |
|---|---|
| Remove markup and noise | `<p>Hi</p>` to `Hi` |
| Expand contractions and slang | `can't` to `cannot`, `pls` to `please` |
| Case folding | `Apple` to `apple` |
| Tokenization | `"I ran."` to `I`, `ran`, `.` |
| Remove punctuation or emojis (task dependent) | drop `!!!` |
| Stop word removal (task dependent) | drop `the`, `is` |
| Stemming or lemmatization | `studies` to `studi` or `study` |

Every step loses information. Case folding merges `US` with `us`. Stop word removal can delete `not`, which reverses a sentiment. Choose steps to suit the task.

## Regular expressions

| Pattern | Matches |
|---|---|
| `[A-Z]` | One capital letter |
| `[^0-9]` | Any character that is not a digit |
| `colou?r` | color or colour |
| `ab*` | a followed by zero or more b |
| `ab+` | a followed by one or more b |
| `\d`, `\w`, `\s` | digit, word character, whitespace |
| `^` and `$` | start and end of line |
| `cat\vert dog` | either word |
| `(ing)$` | ends in ing |

## Lemmatization versus stemming

The **lemma** is the dictionary form: `is, was, are` have lemma `be`. Lemmatization needs a vocabulary and usually the part of speech. Stemming just chops suffixes.

| | Stemming | Lemmatization |
|---|---|---|
| `studies` | studi | study |
| `better` (adjective) | better | good |
| Output is a real word | Not always | Yes |
| Speed | Fast | Slower |

## Worked example

```python
import re
raw = "I can't wait!! Pls send 2 copies of the report ASAP :)"
t = raw.lower()
for a, b in {"can't": "cannot", "pls": "please",
             "asap": "as soon as possible"}.items():
    t = re.sub(r"\b" + a + r"\b", b, t)
t = re.sub(r"[^a-z0-9\s]", " ", t)
tokens = t.split()
print(tokens)
stop = {"i", "of", "the", "as"}
print([w for w in tokens if w not in stop])
```

Output:

```text
['i', 'cannot', 'wait', 'please', 'send', '2', 'copies', 'of', 'the', 'report', 'as', 'soon', 'as', 'possible']
['cannot', 'wait', 'please', 'send', '2', 'copies', 'report', 'soon', 'possible']
```

Lemmatizing would then turn `copies` into `copy`.

## Byte pair encoding (BPE)

Whole-word vocabularies cannot handle unseen words. **BPE** learns subword units:

1. Split every word into characters and add an end marker `_`.
2. Count adjacent symbol pairs, weighted by word frequency.
3. Merge the most frequent pair into a new symbol.
4. Repeat for $k$ merges.

To encode a new word, apply the learned merges in the same order.

### Worked BPE example

Corpus: `mat` 7, `pat` 5, `map` 3, `maps` 4, `cats` 2. Initial symbols: `_ a c m p s t`.

| Merge | Pair chosen | Count | Words after the merge |
|---|---|---|---|
| 1 | m + a | 14 (tied with a + t) | `ma t _`, `p a t _`, `ma p _`, `ma p s _`, `c a t s _` |
| 2 | t + _ | 12 | `ma t_`, `p a t_`, `ma p _`, `ma p s _`, `c a t s _` |
| 3 | ma + t_ | 7 (tied with ma + p) | `mat_`, `p a t_`, `ma p _`, `ma p s _`, `c a t s _` |

Ties are broken by taking the pair counted first. After three merges the vocabulary is `_ a c m p s t ma t_ mat_`. A new word `mats` is encoded as `ma t s _`: merge 1 applies, but `t` is not next to `_`, so merges 2 and 3 do not.

BPE units are frequency based. They need not be real morphemes: `ma` means nothing here.

## Common mistakes

- Removing stop words including negations before sentiment analysis.
- Removing punctuation before sentence segmentation.
- Forgetting word frequencies when counting BPE pairs.

## Exam notes

**Memorise**

- The normalization steps in order.
- BPE loop: count pairs, merge most frequent, repeat.

**Likely questions**

1. *Preprocess a given noisy paragraph.* Show the text after each step, ending with tokens and lemmas.
2. *Does BPE give morphemes?* Not necessarily; it merges by frequency, not meaning.
3. *Why lemmatize instead of stem?* Real words and correct handling of irregular forms, at higher cost.
