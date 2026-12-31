---
title: "Relations Between Word Senses"
summary: "Synonymy, antonymy, hypernymy, meronymy, homonymy, polysemy and related relations."
---

# Relations Between Word Senses

## The idea in plain language

Senses are connected. A rose is a kind of flower, a wheel is part of a car, hot is the opposite of cold. These links let a system reason beyond exact word matches.

## The relations

| Relation | Definition | Example |
|---|---|---|
| Synonymy | same or nearly same meaning | buy, purchase |
| Antonymy | opposite on one scale or direction | hot, cold; up, down |
| Hyponymy | a is a more specific kind of b | rose is a hyponym of flower |
| Hypernymy | a is a more general class of b | flower is a hypernym of rose |
| Meronymy | a is a part or member of b | wheel is a meronym of car |
| Holonymy | a is the whole that has b | car is a holonym of wheel |
| Homonymy | same form, unrelated meanings | bat (animal), bat (cricket) |
| Polysemy | same form, related meanings | head of a person, head of a department |
| Troponymy | a verb naming a manner of another | stroll is a way to walk |
| Entailment (verbs) | doing one implies the other | snore entails sleep |
| Metonymy | one thing named by a related thing | "the crown" for the monarch |

**Direction tip:** read "w1 is a ___ of w2". For `car, wheel`: car is a **holonym** of wheel; wheel is a **meronym** of car. Order changes the answer.

## Homonymy versus polysemy

| | Homonymy | Polysemy |
|---|---|---|
| Meanings | unrelated | related |
| Origin | usually different | one sense extended |
| Dictionary | separate entries | one entry, numbered senses |
| Example | bank (money), bank (river) | school (building), school (institution) |

Homonyms spelled the same are **homographs** (`bass` fish, `bass` sound); sounding the same are **homophones** (`write`, `right`).

Synonymy holds between **senses**, not words: `big` and `large` swap in "a big house" but not in "my big sister".

## Kinds of antonyms

| Kind | Example | Note |
|---|---|---|
| Gradable | hot, cold | middle values exist |
| Complementary | alive, dead | no middle |
| Reversive | rise, fall | opposite directions |

## Worked example: a hypernym tree for "food"

```mermaid
flowchart TD
  F["food"] --> P["produce"]
  F --> D["dairy product"]
  F --> B["baked goods"]
  P --> FR["fruit"]
  P --> V["vegetable"]
  FR --> M["mango"]
  FR --> A["apple"]
  V --> C["carrot"]
  D --> CH["cheese"]
  B --> BR["bread"]
```

Reading upward gives hypernyms (mango, fruit, produce, food). Reading downward gives hyponyms. `mango` and `apple` are **co-hyponyms** (sisters). Hyponymy is transitive: a mango is a food.

## Worked example: classify pairs

| Pair | Relation |
|---|---|
| Hot, Cold | antonymy |
| Car, Wheel | holonym to meronym (part whole) |
| Rose, Flower | hyponym to hypernym |
| Buy, Purchase | synonymy |
| Bank (money), Bank (river) | homonymy |

## Uses

- Query expansion: search "car" also matches "automobile".
- Textual entailment: "I bought a rose" implies "I bought a flower".
- Word similarity and sense disambiguation using the hierarchy.

## Relations between verbs and adjectives

| Pair | Relation |
|---|---|
| whisper, talk | troponym (a manner of talking) |
| buy, pay | entailment |
| kill, die | causation |
| heavy, weight | attribute (adjective to the noun it describes) |
| invent, invention | derivationally related forms |

## Common mistakes

- Swapping hypernym and hyponym. **Hyper** means above.
- Calling `car, wheel` hyponymy. A wheel is not a kind of car.
- Labelling `bank` senses as polysemy.

## Exam notes

**Memorise**

- Every relation with an example and its direction.

**Likely questions**

1. *Identify the relation for each pair.* Say which word is which.
2. *Differentiate polysemy and homonymy.* Related versus unrelated meanings.
3. *Draw a hypernym hyponym hierarchy.* General at top, specific below, "is a kind of" links only.
