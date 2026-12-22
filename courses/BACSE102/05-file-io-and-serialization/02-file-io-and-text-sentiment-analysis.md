---
title: "File I/O and Text Sentiment Analysis"
summary: "Covers UTF-8 text encoding, line/word tokenization, regex punctuation stripping, BufferedReader vs Scanner performance, keyword conflict handling, and Indicative Experiment 9."
---

> [!NOTE]
> **Lab Syllabus Mapping:** This module covers **Indicative Experiments 8, 9, 10, 11, and 12** of **BACSE102 — Problem Solving using Java** (`L = 0, T = 0, P = 4, C = 2`). This topic covers text encoding, tokenization, and keyword analysis for **Experiment 9 (Basic Sentiment Analysis from File Input)**.

---

## 1. Intuition: Turning Raw Sentences into Clean Tokens

Computers store text as **numbers mapped to characters** (encoding). To inspect words cleanly without tripping over `"happy!"`, `"HAPPY"`, or `"badminton"`, you follow a 3-step pipeline:

1. **Read with explicit encoding** (`StandardCharsets.UTF_8`).
2. **Normalize case** (`toLowerCase(Locale.ROOT)`).
3. **Tokenize on word boundaries** (splitting away punctuation and spaces).

---

## 2. Character Encoding: Always Specify `StandardCharsets.UTF_8`

- **Historical bug:** Legacy `new FileReader("input.txt")` used the OS default charset (e.g., Windows-1252 on Windows vs UTF-8 on Linux). Moving a file between machines silently corrupted accented characters or symbols!

- **Modern fix (Java 11+):**
  - `Files.readString(path, StandardCharsets.UTF_8)`
  - `Files.writeString(path, content, StandardCharsets.UTF_8)`
  - `new FileReader("input.txt", StandardCharsets.UTF_8)`

- **Why `Locale.ROOT` for `toLowerCase`?**
  - Avoids the classic Turkish-locale bug where `'I'.toLowerCase()` becomes dotless `'ı'` instead of `'i'`!

---

## 3. Tokenization and `BufferedReader` vs `Scanner`

### Splitting Sentences into Clean Words

- **Naive `split(" ")`:** Fails on `"happy!"` (keeps `!`) and double spaces (creates `""`).

- **Clean regex `split("[^a-z]+")` (after lowercasing):**
  - Treats any run of spaces, commas, periods, exclamation marks, or digits as a separator.
  - `"This movie is excellent, happy!"` → `["this", "movie", "is", "excellent", "happy"]`.

### `BufferedReader` vs `Scanner` vs `Files.readString`

| API | Speed | Parsing Convenience | Best For |
| --- | --- | --- | --- |
| `BufferedReader` | **Fast** (8 KB buffer, no regex) | Manual `readLine()` + `split()` | Large multi-megabyte text files |
| `Scanner` | Slower (regex engine per token) | Built-in `nextInt()`, `nextDouble()` | Small inputs, mixed token types |
| `Files.readString` | Very fast for small files | One-line whole-file read | Small config/sentence files (like Exp 9) |

---

## 4. Indicative Experiment 9: Basic Sentiment Analysis

### Problem Specification (`BACSE102.txt`)

Mr. Styles wants to classify a sentence written to **`input.txt`** and save the result to **`output.txt`** (plus display it):

- **Positive keywords:** `happy`, `good`, `excellent`, `positive`

- **Negative keywords:** `sad`, `bad`, `terrible`, `negative`

- **Anything else:** `Neutral`

> [!WARNING]
> **Ambiguities in the syllabus statement (`BACSE102.txt`):**
> - **Both positive and negative words (ties):** The syllabus does not specify what to return when both keyword types appear. Counting occurrences (`posCount > negCount` → `Positive`, `negCount > posCount` → `Negative`, tie → `Neutral`) handles mixed sentences cleanly.
> - **Whole-word vs substring matching:** Substring `contains("bad")` would falsely flag `"badminton"` as negative! The code below uses whole-word tokenization (`split("[^a-z]+")`) to prevent false positives.
> - **Capitalization of output:** Syllabus mixes `"positive, negative, or neutral"` and `"Neutral"`; code outputs `"Positive"`, `"Negative"`, `"Neutral"` consistently.
> - **Negation phrases:** Simple keyword matching cannot detect sarcasm or negation (e.g., `"not good"` counts `good` as positive).

### Complete Runnable Solution (`SentimentFileApp.java`)

```java
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Locale;
import java.util.Scanner;
import java.util.Set;

public class SentimentFileApp {
    private static final Set<String> POSITIVE = Set.of("happy", "good", "excellent", "positive");
    private static final Set<String> NEGATIVE = Set.of("sad", "bad", "terrible", "negative");

    static String classify(String sentence) {
        int posCount = 0;
        int negCount = 0;

        // Normalize case and split on non-letter characters for whole-word matching
        String normalized = sentence.toLowerCase(Locale.ROOT);
        String[] words = normalized.split("[^a-z]+");

        for (String word : words) {
            if (POSITIVE.contains(word)) {
                posCount++;
            } else if (NEGATIVE.contains(word)) {
                negCount++;
            }
        }

        if (posCount > negCount) {
            return "Positive";
        } else if (negCount > posCount) {
            return "Negative";
        } else {
            return "Neutral";
        }
    }

    public static void main(String[] args) {
        Path inputPath = Path.of("input.txt");
        Path outputPath = Path.of("output.txt");

        try (Scanner sc = new Scanner(System.in)) {
            String sentence = sc.nextLine();

            // Write input sentence to input.txt
            Files.writeString(inputPath, sentence, StandardCharsets.UTF_8);

            // Read sentence back from input.txt and classify
            String content = Files.readString(inputPath, StandardCharsets.UTF_8);
            String sentiment = classify(content);

            // Write sentiment to output.txt and display
            Files.writeString(outputPath, sentiment, StandardCharsets.UTF_8);
            System.out.println(sentiment);
        } catch (IOException e) {
            System.out.println("I/O Error: " + e.getMessage());
        }
    }
}
```

### Line-by-Line Walkthrough

- **`Set.of(keywords)` (Java 9+):** Creates immutable, **$O(1)$** average lookup sets for both keyword lists.

- **`normalized.split("[^a-z]+")`:** Splits on punctuation/whitespace so `"happy!"` matches `"happy"`, while `"badminton"` stays `"badminton"` (no false match!).

- **`Files.writeString` / `Files.readString` (Java 11+):** Opens, writes/reads, flushes, and closes the file atomically in one single call using explicit UTF-8.

- **Complexity:** **$O(L)$** time (where $L$ is sentence length) and **$O(L)$** space for the token array. *(Using `BufferedReader` line by line handles giant multi-GB files in $O(\text{line length})$ space.)*

### Verified Test Cases (JDK 25)

| Input Sentence (written to `input.txt`) | Word Hits | Actual Output (and `output.txt`) |
| --- | --- | --- |
| `This movie is excellent and made me happy!` | pos=2 (`excellent`, `happy`), neg=0 | `Positive` |
| `What a terrible, sad day.` | pos=0, neg=2 (`terrible`, `sad`) | `Negative` |
| `The weather is cloudy today.` | pos=0, neg=0 | `Neutral` |
| `Badminton is a sport, not good or bad.` | pos=1 (`good`), neg=1 (`bad`); `badminton` ignored! | `Neutral` |

---

## 5. Common Mistakes and Misconceptions

- **Using `sentence.contains("bad")` instead of whole-word tokens:**
  - Falsely classifies `"badminton"` or `"saddles"` as negative!

- **Forgetting to strip punctuation:**
  - `"happy!"` fails to equal `"happy"` unless punctuation is stripped or split away.

- **Relying on platform-default charset:**
  - Always specify `StandardCharsets.UTF_8` explicitly for cross-OS consistency.

- **Using `sc.next()` instead of `sc.nextLine()`:**
  - Reads only the very first word of the sentence!

- **Using `toLowerCase()` without `Locale.ROOT`:**
  - Subtle bug in certain locales like Turkish; `Locale.ROOT` is locale-safe.

---

## 6. Exam Notes

### Memorisation Checklist

- [ ] Always specify **`StandardCharsets.UTF_8`** in file reads/writes (avoid platform-default traps).
- [ ] Normalize text with `toLowerCase(Locale.ROOT)` before matching keywords.
- [ ] Whole-word regex `split("[^a-z]+")` strips punctuation and avoids substring false positives (`"badminton"`).
- [ ] `Set.of("happy", "good", "excellent", "positive")` gives immutable $O(1)$ average keyword lookup.
- [ ] `BufferedReader` (fast, large text) vs `Scanner` (convenient regex token parsing) vs `Files.readString` (concise, small files).
- [ ] Experiment 9: `input.txt` → classify positive/negative/neutral → `output.txt` + console output.

### Likely Exam Questions & Crisp Short Answers

*(Representative practice questions derived from syllabus concepts; not drawn from real past papers.)*

1. **Q: Why should `StandardCharsets.UTF_8` be passed explicitly when reading/writing text files?**
   **A:** Older constructors like `FileReader(String)` relied on the host OS default encoding, causing corrupted characters when files moved across operating systems. Explicit UTF-8 guarantees identical encoding everywhere.

2. **Q: Why is `BufferedReader` faster than `Scanner` for reading large text files?**
   **A:** `BufferedReader` simply buffers raw characters in an 8 KB array and scans for line breaks, whereas `Scanner` parses tokens using regular expressions with extra overhead per token.

3. **Q: Why is whole-word tokenization better than `sentence.contains("bad")` for sentiment analysis?**
   **A:** Substring matching triggers false positives on unrelated words such as `"badminton"` or `"saddles"`, while whole-word splitting checks exact tokens.

4. **Q: Why is `Set.of` preferred over `List.contains` for keyword lookup?**
   **A:** `Set` lookup runs in **$O(1)$** average time via hashing, whereas `List.contains` performs an $O(k)$ linear scan across keywords.
