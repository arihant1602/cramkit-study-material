---
title: "Stemming and the Porter Stemmer"
summary: "Rule based suffix stripping, the measure of a word and the Porter steps traced on examples."
---

# Stemming and the Porter Stemmer

## The idea in plain language

`connect, connected, connecting, connection` are about the same thing. **Stemming** strips endings so they all become `connect`. No dictionary is used, only rules, so the result may not be a real word.

## Notation

A letter is a **consonant** if it is not a, e, i, o, u, and `y` counts as a consonant when it starts the word or follows a vowel. Any word can be written as

$$[C](VC)^m[V]$$

where $C$ is a run of consonants and $V$ a run of vowels. $m$ is the **measure**.

| $m$ | Examples |
|---|---|
| 0 | tree, by |
| 1 | trouble, oats |
| 2 | private, troubles |

Conditions used in rules: `*v*` the stem has a vowel; `*d` ends in a double consonant; `*o` ends consonant-vowel-consonant where the last is not w, x or y; `*S` ends in s.

In each rule list, only the rule with the **longest matching suffix** is considered. If its condition fails, the step does nothing.

## The steps

| Step | Purpose | Main rules |
|---|---|---|
| 1a | Plurals | SSES→SS, IES→I, SS→SS, S→(nothing) |
| 1b | Past and -ing | ($m>0$) EED→EE; (`*v*`) ED→ ; (`*v*`) ING→ |
| 1b clean-up | only if ED or ING removed | AT→ATE, BL→BLE, IZ→IZE; double consonant (not l, s, z)→single; ($m=1$ and `*o`)→add E |
| 1c | y to i | (`*v*`) Y→I |
| 2 | ($m>0$) long suffixes | ATIONAL→ATE, TIONAL→TION, IZER→IZE, IZATION→IZE, ATION→ATE, IVENESS→IVE, FULNESS→FUL, BILITI→BLE, ALITI→AL |
| 3 | ($m>0$) | ICATE→IC, ALIZE→AL, ICAL→IC, FUL→ , NESS→ , ATIVE→ |
| 4 | ($m>1$) remove | AL, ANCE, ENCE, ER, IC, ABLE, IBLE, ANT, EMENT, MENT, ENT, ION (stem ends s or t), OU, ISM, ATE, ITI, OUS, IVE, IZE |
| 5a | final e | ($m>1$) E→ ; ($m=1$ and not `*o`) E→ |
| 5b | double l | ($m>1$, `*d`, ends l) single letter |

## Worked traces

| Word | 1a | 1b | 1c | 2 | 3 | 4 | 5 | Result |
|---|---|---|---|---|---|---|---|---|
| hopping | | hop | | | | | | hop |
| filing | | file | | | | | | file |
| ponies | poni | | | | | | | poni |
| relational | | | | relate | | | relat | relat |
| generalizations | generalization | | | generalize | general | gener | | gener |
| computational | | | | computate | | comput | | comput |
| evaluating | | evaluate | | | | evalu | | evalu |
| effectiveness | | | | effective | | effect | | effect |
| methods | method | | | | | | | method |
| were | | | | | | | | were |
| are | | | | | | | ar | ar |

Reasoning for `hopping`: the stem before ING is `hopp`, which has a vowel, so remove ING. `hopp` ends in a double consonant other than l, s, z, so it becomes `hop`.

Reasoning for `filing`: removing ING leaves `fil`, with $m=1$ and `*o` true, so add E.

## A full sentence

Input: "The engineers were optimizing computational methods."

Stems: `the engin were optim comput method`

## Errors stemmers make

| Error | Meaning | Example |
|---|---|---|
| Over-stemming | Different meanings merged | `universe`, `university` both become `univers` |
| Under-stemming | Related forms kept apart | `alumnus` and `alumni` stay different |

Lemmatization avoids many of these by using a dictionary and the part of speech.

## Other stemmers

The **Snowball** stemmer (Porter2) is a revised version with support for several languages. The **Lancaster** stemmer is more aggressive.

> [!NOTE]
> Libraries often ship small changes to the original algorithm, so their output can differ from a hand trace for some words. In an exam, trace the rules.

## Common mistakes

- Applying a shorter suffix after the longest one failed its condition. For `agreement`, EMENT leaves `agre` with $m=1$, so step 4 stops and the word is unchanged.
- Computing $m$ on the whole word instead of the stem before the suffix.
- Expecting real words as output.

## Exam notes

**Memorise**

- The form $[C](VC)^m[V]$, step purposes, step 1 rules.

**Likely questions**

1. *Stem each word of a sentence.* Trace step by step, then write the stemmed sentence.
2. *One limitation compared to lemmatization?* Output may not be a word, and irregular forms such as `went` are not mapped to `go`.
3. *Find $m$ for "problem".* pr, o, bl, e, m gives $C(VC)(VC)$, so $m=2$.
