---
title: "DNA Sequence Processing"
summary: "Validating DNA strings and performing matching, counting, replacement, transcription, position search and complement operations."
---

# DNA Sequence Processing

A DNA strand is written as a string over four **bases**: A, C, G, T. This experiment applies string, list, set and dictionary tools to such strings.

---

## 1. Tools needed

```python
seq = "ATCGATATAA"
print(set(seq) <= set("ACGT"))          # only valid letters?
print("ATA" in seq)                     # substring test
print(seq.count("A"))
print(seq.replace("AT", "X"))
print(seq.find("ATA"), seq.find("GGG"))
print(seq.translate(str.maketrans("ACGT", "TGCA")))
```

```text
True
True
5
XCGXXAA
4 -1
TAGCTATATT
```

`str.maketrans(from, to)` builds a character mapping, and `translate` applies all the changes **at once**.

> [!IMPORTANT]
> Do not build the complement with chained `replace`. After `replace("A", "T")`, a later `replace("T", "A")` changes the new letters back.

---

## 2. The experiment

For $n$ sequences:

1. Check each contains only A, C, G, T: `Valid` or `Invalid`.
2. Search for `TATAAA` (or the given sequence): `Match` or `No Match`.
3. Count a given base (such as `A`) in each.
4. Store the unique bases and their total frequency in a dictionary.
5. Replace a substring, for example `AT` by `X` (`TATA` becomes `TXA`).
6. Convert DNA to RNA by replacing `T` with `U`, stored in a list.
7. Find the position of a pattern.
8. Produce the complementary strand: A pairs with T, C with G (`ATCGA` gives `TAGCT`).

**Input order:** n, the n sequences, the specific sequence, the base to count, the substring to replace, its replacement, the DNA to RNA source letter, its replacement, the pattern.

> [!NOTE]
> The statement says the operations apply to **valid** sequences, so invalid ones are reported once and then skipped. Positions are not defined as 0 or 1 based. We print **1-based** positions, as biologists count.

### Solution

```python
def positions(seq, pattern):
    found, start = [], seq.find(pattern)
    while pattern and start != -1:
        found.append(start + 1)                 # 1-based
        start = seq.find(pattern, start + 1)    # allows overlaps
    return found


def process(sequences, motif, base, old, new, src, dst, pattern):
    valid = []
    for i, seq in enumerate(sequences, start=1):
        ok = len(seq) > 0 and set(seq) <= set("ACGT")
        print(f"DNA sequence {i} {'Valid' if ok else 'Invalid'}")
        if ok:
            valid.append((i, seq))

    for i, seq in valid:
        print(f"DNA sequence {i} {'Match' if motif in seq else 'No Match'}")

    for i, seq in valid:
        print(f"DNA sequence {i} count: {seq.count(base)}")

    frequency = {"A": 0, "T": 0, "G": 0, "C": 0}
    for _, seq in valid:
        for ch in seq:
            frequency[ch] += 1
    print("Frequency of Unique bases:", frequency)

    for i, seq in valid:
        print(f"DNA sequence {i}: {seq.replace(old, new)}")

    rna = [seq.replace(src, dst) for _, seq in valid]
    print(f"DNA to RNA:{rna}")

    for i, seq in valid:
        where = positions(seq, pattern)
        text = ", ".join(map(str, where)) if where else "Not found"
        print(f"Position of the pattern in DNA sequence {i}: {text}")

    table = str.maketrans("ACGT", "TGCA")
    for i, seq in valid:
        print(f"Complementary strand of DNA sequence {i}: {seq.translate(table)}")


process(["ATCGATATAAAG", "GGCCTATA", "ATXG"],
        "TATAAA", "A", "AT", "X", "T", "U", "ATA")
```

```text
DNA sequence 1 Valid
DNA sequence 2 Valid
DNA sequence 3 Invalid
DNA sequence 1 Match
DNA sequence 2 No Match
DNA sequence 1 count: 6
DNA sequence 2 count: 2
Frequency of Unique bases: {'A': 8, 'T': 5, 'G': 4, 'C': 3}
DNA sequence 1: XCGXXAAAG
DNA sequence 2: GGCCTXA
DNA to RNA:['AUCGAUAUAAAG', 'GGCCUAUA']
Position of the pattern in DNA sequence 1: 5, 7
Position of the pattern in DNA sequence 2: 6
Complementary strand of DNA sequence 1: TAGCTATATTTC
Complementary strand of DNA sequence 2: CCGGATAT
```

Lab version:

```python
# not runnable: needs process() above and a keyboard
n = int(input())
sequences = [input().strip().upper() for _ in range(n)]
motif = input().strip()
base = input().strip()
old = input().strip()
new = input().strip()
src = input().strip()
dst = input().strip()
pattern = input().strip()
process(sequences, motif, base, old, new, src, dst, pattern)
```

### Line by line idea

| Code | What it does |
| :--- | :--- |
| `set(seq) <= set("ACGT")` | subset test: every letter is a base |
| `len(seq) > 0` | an empty set is a subset of anything, so block it |
| `valid.append((i, seq))` | keeps the original number with the sequence |
| `motif in seq` | substring search |
| `frequency` preset | fixes the key order A, T, G, C and shows zeros |
| `seq.find(pattern, start + 1)` | continues searching just after the last hit |
| list comprehension `rna` | the RNA list |
| `translate(table)` | complement in one pass |

---

## 3. Edge cases

```python
def positions(seq, pattern):
    found, start = [], seq.find(pattern)
    while pattern and start != -1:
        found.append(start + 1)
        start = seq.find(pattern, start + 1)
    return found

print(positions("AAAA", "AA"), "AAAA".count("AA"))
print(set("") <= set("ACGT"))
print("TATA".replace("AT", "X"))
print(set("atcg") <= set("ACGT"), set("atcg".upper()) <= set("ACGT"))
print("ATCGA".translate(str.maketrans("ACGT", "TGCA")))
```

```text
[1, 2, 3] 2
True
TXA
False True
TAGCT
```

- Overlapping matches: `find` in a loop gets all three, `count` gets two.
- Lower case input is invalid unless you call `upper()` first.
- Empty pattern: we return no positions instead of looping.

## 4. Second worked example: reverse complement and GC content

The other strand of DNA is read backwards, giving the **reverse complement**. **GC content** is the share of G and C.

```python
seq = "ATGCGC"
rc = seq.translate(str.maketrans("ACGT", "TGCA"))[::-1]
gc = (seq.count("G") + seq.count("C")) / len(seq) * 100
print(rc, f"{gc:.1f}%")
codons = [seq[i:i + 3] for i in range(0, len(seq), 3)]
print(codons)
```

```text
GCGCAT 66.7%
['ATG', 'CGC']
```

## 5. Tracing the position search

Searching `ATA` in `ATCGATATAAAG`:

| Call | Found at (0-based) | Reported (1-based) |
| :--- | :---: | :---: |
| `find("ATA")` | 4 | 5 |
| `find("ATA", 5)` | 6 | 7 |
| `find("ATA", 7)` | -1 | stop |

The two hits **overlap** at the letter in position 7. Restarting from `start + len(pattern)` would miss the second one.

The same search with a regex lookahead, which matches without consuming:

```python
import re
seq = "ATCGATATAAAG"
print([m.start() + 1 for m in re.finditer(r"(?=ATA)", seq)])
print(bool(re.fullmatch(r"[ACGT]+", seq)))
```

```text
[5, 7]
True
```

---

## Common mistakes

- Using chained `replace` for the complement.
- Reporting a 0-based index without saying so.
- Forgetting that `replace` returns a new string.

## Exam notes

**Memorise**

- Valid: `set(seq) <= set("ACGT")`.
- RNA: replace T with U.
- Complement: A with T, C with G.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| Complement of `ATCGA`? | `TAGCT` |
| What does `find` return if absent? | `-1` |
| How to find all overlapping matches? | Call `find` repeatedly from the last position plus one. |
| Which structure stores base frequencies? | A dictionary. |
