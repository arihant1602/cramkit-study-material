---
title: "Introduction to NLP and Its Applications"
summary: "What NLP is, understanding versus generation, the processing pipeline and real-life applications."
---

# Introduction to NLP and Its Applications

## The idea in plain language

People talk and write in languages like English, Tamil or Hindi. Computers work with numbers and exact instructions. **Natural language processing (NLP)** is the set of methods that lets a computer read, interpret, and produce human language.

## Precise definition

NLP is the field, drawing on computer science, linguistics and statistics, that builds computational models to analyse, understand and generate natural language in text or speech.

A *natural* language is one that grew through human use. A *formal* language, such as C or Python, was designed with a fixed grammar and exactly one meaning per statement.

| Point | Natural language | Formal language |
|---|---|---|
| Ambiguity | Very common | Designed out |
| Rules | Many exceptions | Strict |
| Change over time | Constant | Only by new versions |
| Missing information | Listener fills it in | Error |

## Two halves: understanding and generation

| | Natural language understanding (NLU) | Natural language generation (NLG) |
|---|---|---|
| Direction | Text to meaning | Meaning or data to text |
| Steps | Tokenize, analyse words, parse, interpret meaning, use context | Decide what to say, plan sentences, choose words, realise grammatical text |
| Main difficulty | Ambiguity: many readings of one input | Choice: many ways to say one thing |
| Example | Finding that "book a cab" is a ride request | Writing "Your cab arrives in 5 minutes" |

```mermaid
flowchart LR
  A["User text or speech"] --> B["Understanding"]
  B --> C["Meaning: intent and entities"]
  C --> D["Application logic"]
  D --> E["Generation"]
  E --> F["Reply text or speech"]
```

## The processing pipeline

| Stage | Question it answers |
|---|---|
| Lexical and morphological analysis | What are the words and their parts? |
| Syntactic analysis | How are the words structured into a sentence? |
| Semantic analysis | What does the sentence mean literally? |
| Discourse analysis | How does it connect to earlier sentences? |
| Pragmatic analysis | What did the speaker intend in this situation? |

## Approaches

| Approach | How it works | Strength | Weakness |
|---|---|---|---|
| Rule based (symbolic) | Hand-written grammars and patterns | Transparent, needs no data | Hard to scale, brittle |
| Statistical | Probabilities estimated from a corpus | Handles ambiguity by preference | Needs labelled data and features |
| Neural | Learns representations with deep networks | Highest accuracy, few hand features | Data and compute hungry, hard to explain |

## Real-life applications

| Application | Input to output | Core techniques |
|---|---|---|
| Machine translation | Sentence to sentence in another language | Encoder-decoder, attention |
| Sentiment analysis | Review to positive, negative or neutral | Classification |
| Named entity recognition | Text to names, places, dates | Sequence labelling |
| Summarization | Long document to short text | Extraction or generation |
| Question answering | Question to answer | Retrieval, reading, knowledge bases |
| Chatbots and voice assistants | Utterance to reply or action | Intent detection, generation |
| Spam filtering | Email to spam or not | Classification |
| Spelling correction, autocomplete | Partial text to suggestion | Edit distance, language models |
| Information retrieval | Query to ranked documents | TF-IDF, embeddings |

## Worked example: one command through the pipeline

Command to a hospital assistant: **"Take the blue file to room twelve."**

1. **Speech to text** (if spoken).
2. **Tokenization:** `Take | the | blue | file | to | room | twelve | .`
3. **Morphology:** `take` (verb, base form), `file` (noun, singular), `twelve` (number, value 12).
4. **Syntax:** an imperative sentence. Verb `Take`, object `the blue file`, prepositional phrase `to room twelve`.
5. **Semantics:** action = transport, theme = file (colour blue), destination = room 12.
6. **Discourse:** if two blue files were mentioned earlier, decide which one "the blue file" refers to.
7. **Pragmatics:** the imperative is a request to act now, so the system should move, not merely record a fact.
8. **Action and generation:** drive to room 12 and say "Delivering the blue file to room 12."

## Why NLP is hard

- Ambiguity at every level.
- Variation: slang, spelling mistakes, mixed languages ("code switching").
- World knowledge is needed: "The trophy did not fit in the bag because it was too big" needs knowledge of sizes.
- New words and changing meanings.
- Sparse data: most word sequences are never seen in training.

## Common mistakes

- Treating NLP as only chatbots. Spell checkers and search engines are NLP too.
- Mixing up NLU and NLG.
- Writing the pipeline as if every system runs every stage separately. Modern neural systems often learn several stages jointly.

## Exam notes

**Memorise**

- Definition of NLP, NLU versus NLG.
- Five analysis stages in order: morphological, syntactic, semantic, discourse, pragmatic.
- Three approaches: rule based, statistical, neural.

**Likely questions**

1. *Explain the stages of NLP with one sentence as input.* Walk the sentence through each stage as in the worked example, giving the output of each.
2. *Differentiate understanding and generation.* Text to meaning versus meaning to text; ambiguity versus choice.
3. *Pick an application and map stages to it.* For sentiment analysis: tokenize and normalise, find negation and modifiers (syntax), judge word meaning (semantics), link "it" to the product (discourse), detect sarcasm (pragmatics).
