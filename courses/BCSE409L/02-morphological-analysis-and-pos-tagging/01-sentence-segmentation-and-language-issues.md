---
title: "Sentence Segmentation and Language Specific Issues"
summary: "Finding sentence boundaries and the tokenization problems posed by different languages."
---

# Sentence Segmentation and Language Specific Issues

## The idea in plain language

Before analysing sentences, a program has to find where each one starts and ends. A full stop looks like an easy signal, but it is also used in abbreviations, decimals and web addresses.

## Precise definition

**Sentence segmentation** (sentence boundary detection) divides running text into sentences. It is usually done together with tokenization.

## Which characters end a sentence?

| Mark | Reliability |
|---|---|
| `?` and `!` | Fairly reliable |
| `.` | Ambiguous: "Dr.", "3.14", "e.g.", "www.site.org" |
| Newline | Meaningful in chat and lists, not in wrapped text |
| Danda `।` | Sentence end in Hindi and several Indian languages |
| `。` | Chinese and Japanese full stop |

## Methods

1. **Rules:** split at `.?!` followed by space and a capital letter, with an abbreviation list as exceptions.
2. **Supervised classifier:** for each period, predict boundary or not from features such as the word before, the word after, capitalisation and abbreviation length.
3. **Unsupervised:** the Punkt algorithm learns likely abbreviations from raw text.

```mermaid
flowchart TD
  A["Found a period"] --> B{"Inside a number or web address?"}
  B -- yes --> N["Not a boundary"]
  B -- no --> C{"Word before is a known abbreviation?"}
  C -- yes --> N
  C -- no --> D{"Next word starts with a capital, or text ends?"}
  D -- yes --> Y["Boundary"]
  D -- no --> N
```

## Worked example

Text: `Dr. Rao paid Rs. 4.5 lakh. Was it fair? Yes!`

```python
import re
text = "Dr. Rao paid Rs. 4.5 lakh. Was it fair? Yes!"
abbr = {"Dr.", "Rs.", "Mr.", "e.g."}
sents, cur = [], []
for tok in text.split():
    cur.append(tok)
    if re.search(r"[.?!]$", tok) and tok not in abbr:
        sents.append(" ".join(cur))
        cur = []
print(sents)
print(len(re.split(r"(?<=[.?!])\s+", text)))
```

Output:

```text
['Dr. Rao paid Rs. 4.5 lakh.', 'Was it fair?', 'Yes!']
5
```

The abbreviation-aware version finds 3 sentences. The naive split finds 5, breaking after `Dr.` and `Rs.`.

The simple rule still fails when an abbreviation really ends a sentence ("They sell pens, paper, etc. The shop is small.") if `etc.` is listed. A classifier that also looks at the next word handles this better.

## Language specific issues

| Issue | Languages | Example |
|---|---|---|
| No spaces between words | Chinese, Japanese, Thai | Word segmentation needed first |
| Long compounds | German, Dutch | One word meaning a whole noun phrase |
| Rich morphology (agglutination) | Tamil, Turkish, Finnish | One word carries several suffixes, huge vocabulary |
| Sandhi (sounds merge at joins) | Sanskrit, Malayalam | Word boundaries must be undone |
| Clitics | French, English | `l'ensemble`, `don't` |
| No capital letters | Hindi, Tamil, Arabic | Capitalisation features unavailable |
| Right to left, vowels omitted | Arabic, Hebrew | More ambiguity per written word |
| Free word order | Hindi, Tamil | Order says little about who did what |
| Code mixing | Social media in India | "movie bahut good tha" |

## Segmenting text without spaces: maximum matching

Greedy rule: from the current position take the **longest** dictionary word, then repeat.

Dictionary: `the, them, table, down, there, bled, own`. Input: `thetabledownthere`.

| Position | Longest match |
|---|---|
| `thetabledownthere` | the |
| `tabledownthere` | table |
| `downthere` | down |
| `there` | there |

Result: `the table down there`. Maximum matching works reasonably for Chinese but poorly for English-like strings, where a long first match can spoil the rest. With the input `themen` and words `the, them, men`, greedy takes `them` and is left with `en`. Modern segmenters use sequence models or subword units.

## Common mistakes

- Splitting on every period.
- Assuming English rules work for all languages.
- Running segmentation after removing punctuation, which destroys the boundaries.

## Exam notes

**Memorise**

- Why the period is ambiguous.
- Rule based versus classifier based segmentation.
- Maximum matching.

**Likely questions**

1. *Why is sentence segmentation hard?* Periods mark abbreviations, decimals and addresses as well as sentence ends.
2. *Give two language specific tokenization problems.* No word spaces in Chinese; agglutination in Tamil and Turkish.
3. *How would you segment text without spaces?* Maximum matching or a character level sequence labeller.
