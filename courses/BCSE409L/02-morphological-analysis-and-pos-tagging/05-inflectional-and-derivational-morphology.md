---
title: "Inflectional and Derivational Morphology"
summary: "Morphemes, the two kinds of affixation, other word formation processes and how to analyse words."
---

# Inflectional and Derivational Morphology

## The idea in plain language

Words are built from smaller meaningful pieces. Some pieces only adjust grammar (`cat` to `cats`). Others create a new word (`teach` to `teacher`).

## Morphemes

A **morpheme** is the smallest unit with meaning or grammatical function.

| Kind | Meaning | Example |
|---|---|---|
| Free | Can stand alone | book, run |
| Bound | Must attach | -s, un-, -ness |
| Stem or root | Core meaning | `help` in `unhelpful` |
| Affix | Added to a stem | prefix, suffix, infix, circumfix |

## Inflection

Adds grammatical information. The word class and core meaning stay the same. English has eight inflectional suffixes:

| Affix | Function | Example |
|---|---|---|
| -s | noun plural | books |
| -'s | possessive | Ravi's |
| -s | third person singular present | walks |
| -ed | past tense | walked |
| -ing | present participle | walking |
| -en, -ed | past participle | eaten |
| -er | comparative | taller |
| -est | superlative | tallest |

## Derivation

Creates a new word, often changing the word class or meaning.

| Base | Affix | Result | Change |
|---|---|---|---|
| teach (V) | -er | teacher (N) | verb to noun |
| beauty (N) | -ful | beautiful (Adj) | noun to adjective |
| modern (Adj) | -ize | modernize (V) | adjective to verb |
| quick (Adj) | -ly | quickly (Adv) | adjective to adverb |
| kind (Adj) | un- | unkind (Adj) | meaning reversed |

## Comparison

| Point | Inflection | Derivation |
|---|---|---|
| New dictionary word? | No | Yes |
| Changes word class? | No | Often |
| Position in word | Outermost | Closer to the stem |
| Productivity | Applies to nearly all members of a class | Selective |
| Meaning | Predictable | Sometimes unpredictable |
| Number per word in English | Usually one | Several possible |

## Worked example: two of each

| Root | Inflected forms | Derived forms |
|---|---|---|
| help (V) | helps (3rd singular), helped (past) | helper (N, one who helps), helpful (Adj) |
| dark (Adj) | darker, darkest | darkness (N), darken (V) |

## Worked example: order of affixes

`unbreakable`: break (V) + -able gives breakable (Adj), then un- gives unbreakable (Adj). `un-` attaches after `-able`, because this "not" meaning of `un-` joins adjectives.

```mermaid
flowchart TD
  A["unbreakable (Adj)"] --> B["un-"]
  A --> C["breakable (Adj)"]
  C --> D["break (V)"]
  C --> E["-able"]
```

`nationalizations`: nation + al + ize + ation + s. Four suffixes: three derivational, then the inflectional `-s` last.

## Other ways to form words

| Process | Example |
|---|---|
| Compounding | black + board gives blackboard |
| Cliticization | I + am gives I'm |
| Conversion (zero derivation) | "to google", "an email" |
| Blending | breakfast + lunch gives brunch |
| Clipping | laboratory gives lab |
| Acronym | NLP |
| Reduplication | bye-bye |

## Spelling changes and irregular forms

| Change | Example |
|---|---|
| Consonant doubling | run to running |
| E deletion | make to making |
| E insertion | box to boxes |
| Y to IE | city to cities |
| K insertion | picnic to picnicked |
| Irregular (suppletion, vowel change) | go to went, mouse to mice |

## Why NLP cares

- Search should match `run` and `running`.
- Features such as number and tense feed parsing and translation.
- Morphologically rich languages (Tamil, Turkish) have far too many word forms to list, so analysis is needed.

## Common mistakes

- Calling `-er` always the same morpheme: in `taller` it is inflectional (comparative), in `singer` derivational (agent).
- Thinking derivation must change the word class: `un-` and `re-` do not.
- Splitting words by letters only: `butter` is not butt + er.

## Exam notes

**Memorise**

- The eight English inflectional suffixes.
- The comparison table.

**Likely questions**

1. *Give two inflected and two derived forms of a root and explain.* State each affix, the class change and meaning.
2. *Break down "unhappiness".* un + happy + ness: Adj, negated, then noun.
3. *Which comes outermost?* Inflection, as in work-er-s.
