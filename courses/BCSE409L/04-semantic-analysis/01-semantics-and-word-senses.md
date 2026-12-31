---
title: "Semantics, Lexical Semantics and Word Senses"
summary: "Meaning at word and sentence level, lemmas and senses, meaning representations and WordNet."
---

# Semantics, Lexical Semantics and Word Senses

## The idea in plain language

**Semantics** is the study of meaning. **Lexical semantics** is about the meaning of words; **compositional semantics** is about how word meanings combine into sentence meaning.

## Meaning representations

To reason, a system needs a formal form of the sentence.

| Representation | "A dog chased Mia" |
|---|---|
| First order logic | $\exists x\, Dog(x) \land Chased(x, Mia)$ |
| Event (neo-Davidsonian) | $\exists e\, \exists x\, Chasing(e) \land Agent(e, x) \land Dog(x) \land Theme(e, Mia)$ |
| Frame | CHASE [chaser: dog, chased: Mia] |

**Principle of compositionality:** the meaning of a whole is built from the meanings of its parts and the way they are combined. Idioms ("kick the bucket") break it.

## Lemma, wordform and sense

| Term | Meaning | Example |
|---|---|---|
| Wordform | the string as written | mice, banks |
| Lemma | dictionary form | mouse, bank |
| Word sense | one distinct meaning of a lemma | bank as institution, bank as river edge |
| Gloss | short definition of a sense | "sloping land beside water" |

Senses may be listed as `bank1`, `bank2`. Deciding where one sense ends and another starts is hard; dictionaries differ.

### Testing for distinct senses (zeugma)

"Does this flight **serve** breakfast?" and "Does this airline **serve** Chennai?" Joining them, "Does it serve breakfast and Chennai?", sounds odd. The oddness suggests two senses of `serve`.

## WordNet

**WordNet** is a lexical database of English. Nouns, verbs, adjectives and adverbs are grouped into **synsets** (sets of synonyms), each with a gloss and examples, linked by relations.

| | Ordinary dictionary | WordNet |
|---|---|---|
| Unit | headword | synset (a concept) |
| Order | alphabetical | network of relations |
| Synonyms | sometimes listed | the basis of the structure |
| Relations | few | hypernym, hyponym, meronym, antonym and more |
| Use | read by people | used by programs |

Example entry layout for the noun `bank`:

```text
synset 1: {bank}                gloss: sloping land beside a body of water
synset 2: {depository financial institution, bank}
                                gloss: institution that accepts deposits
```

Each synset has a **supersense** (lexicographer file) such as `noun.object`, `noun.group`, `noun.animal`, `noun.food`, `verb.motion`.

## Connotation and word meaning

Words also carry attitude. Osgood's three dimensions are **valence** (pleasant or not), **arousal** (intensity) and **dominance** (control). `happy` has high valence; `furious` has high arousal.

## Two ways to represent word meaning

| | Knowledge based | Distributional |
|---|---|---|
| Source | hand built lexicons | counts and learning from corpora |
| Form | relations between senses | vectors |
| Coverage | limited, misses new words | broad |
| Interpretability | high | low |

## Changing meanings

Word meaning drifts: `mouse` gained a device sense and `viral` a popularity sense. Systems handle this by retraining or updating on recent text and by using context dependent embeddings.

## Worked example: compositional meaning

"Every student reads a book" has two logical forms:

$$\forall x\, [Student(x) \rightarrow \exists y\, (Book(y) \land Reads(x,y))]$$

$$\exists y\, [Book(y) \land \forall x\, (Student(x) \rightarrow Reads(x,y))]$$

The first allows a different book per student; the second says one shared book. The words and the syntax tree are the same, so this is a **scope ambiguity**.

"Ravi does not like tea": $\neg Likes(Ravi, Tea)$.

## Common mistakes

- Treating lemma and sense as the same thing.
- Calling WordNet a corpus.
- Assuming every word has exactly one vector meaning.

## Exam notes

**Memorise**

- Lemma, sense, gloss, synset, compositionality.

**Likely questions**

1. *WordNet versus dictionary?* Synset based network with explicit relations versus alphabetical definitions.
2. *Name three WordNet supersenses.* noun.animal, noun.artifact, noun.food.
3. *What is compositional semantics?* Building sentence meaning from word meanings and syntax.
