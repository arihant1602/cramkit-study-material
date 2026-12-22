---
title: "Law of Total Probability and Bayes' Theorem"
summary: "Partitions of a sample space, the Law of Total Probability, derivation and odds form of Bayes' theorem, sequential updating, and worked examples including the base-rate fallacy and Monty Hall."
---

## 1. Plain-Language Intuition

Suppose you know the probability of a *symptom given a disease* (how often a test turns positive when a patient actually has the condition), but what you really want is the probability of the *disease given the symptom* (given a positive test result, how likely is it that the patient is truly sick?).

Bayes' theorem is the exact mathematical formula that **flips a conditional probability around**—converting $P(\text{evidence} \mid \text{cause})$ into $P(\text{cause} \mid \text{evidence})$. It accomplishes this by combining two pieces of information:

1. How common each possible cause was *before* seeing the evidence (the **prior**).
2. How well each cause explains the evidence we just observed (the **likelihood**).

To compute the denominator that normalizes everything back into a valid probability between $0$ and $1$, we first need the **Law of Total Probability**.

---

## 2. Partition of a Sample Space

A finite (or countably infinite) collection of events $\{B_1, B_2, \ldots, B_n\}$ is a **partition** of the sample space $\Omega$ if it satisfies three conditions:

1. **Pairwise mutually exclusive:** $B_i \cap B_j = \emptyset$ for all $i \ne j$. (No two pieces overlap.)
2. **Collectively exhaustive:** $\bigcup_{i=1}^{n} B_i = \Omega$. (Together they cover every possible outcome.)
3. **Positive probability (standard hypothesis for conditioning):** $P(B_i) > 0$ for each $i = 1, 2, \ldots, n$.

Think of a partition as slicing a pizza cleanly with no gaps and no overlapping slices: every outcome $\omega \in \Omega$ falls into *exactly one* slice $B_i$. Consequently, $\sum_{i=1}^{n} P(B_i) = P(\Omega) = 1$.

---

## 3. Law of Total Probability

### 3.1 Statement

If $\{B_1, B_2, \ldots, B_n\}$ is a partition of $\Omega$ with $P(B_i) > 0$ for all $i$, then for any event $A \in \mathcal{F}$:
$$P(A) = \sum_{i=1}^{n} P(A \cap B_i) = \sum_{i=1}^{n} P(B_i)\,P(A \mid B_i).$$

### 3.2 Complete Derivation

Since $\{B_1, \ldots, B_n\}$ is exhaustive, $A$ can be intersected with $\Omega = \bigcup_{i=1}^{n} B_i$:
$$A = A \cap \Omega = A \cap \left(\bigcup_{i=1}^{n} B_i\right) = \bigcup_{i=1}^{n} (A \cap B_i).$$
Because $B_i \cap B_j = \emptyset$ for $i \ne j$, the intersections $(A \cap B_i)$ and $(A \cap B_j)$ are also pairwise disjoint:
$$(A \cap B_i) \cap (A \cap B_j) = A \cap (B_i \cap B_j) = A \cap \emptyset = \emptyset.$$
By finite additivity (or countable additivity for a countably infinite partition):
$$P(A) = \sum_{i=1}^{n} P(A \cap B_i).$$
Finally, substitute the multiplication rule $P(A \cap B_i) = P(B_i)\,P(A \mid B_i)$ for each term:
$$P(A) = \sum_{i=1}^{n} P(B_i)\,P(A \mid B_i). \qquad \blacksquare$$

*Plain-language meaning:* $P(A)$ is a **weighted average** of the conditional probabilities $P(A \mid B_i)$, weighted by how likely each scenario $B_i$ is.

### 3.3 Probability Tree Diagram

Tree diagrams make the Law of Total Probability and Bayes' theorem effortless to visualize. Multiply probabilities **along** a branch to get a joint probability $P(B_i \cap A)$, and **sum** across all branches ending in $A$ to get $P(A)$:

```mermaid
flowchart LR
    S["Start (Omega)"] -->|"P(B1)"| B1["Scenario B1"]
    S -->|"P(B2)"| B2["Scenario B2"]
    S -->|"P(B3)"| B3["Scenario B3"]
    B1 -->|"P(A given B1)"| A1["B1 and A: P(B1)*P(A given B1)"]
    B1 -->|"P(Ac given B1)"| A1c["B1 and Ac"]
    B2 -->|"P(A given B2)"| A2["B2 and A: P(B2)*P(A given B2)"]
    B2 -->|"P(Ac given B2)"| A2c["B2 and Ac"]
    B3 -->|"P(A given B3)"| A3["B3 and A: P(B3)*P(A given B3)"]
    B3 -->|"P(Ac given B3)"| A3c["B3 and Ac"]
```

Bayes' theorem simply asks: **out of all paths ending in $A$, what fraction came through branch $B_k$?**

---

## 4. Bayes' Theorem

### 4.1 Statement

Let $\{B_1, B_2, \ldots, B_n\}$ be a partition of $\Omega$ with $P(B_i) > 0$ for each $i$, and let $A \in \mathcal{F}$ be an event with $P(A) > 0$. Then for any $k \in \{1, 2, \ldots, n\}$:
$$P(B_k \mid A) = \frac{P(B_k)\,P(A \mid B_k)}{P(A)} = \frac{P(B_k)\,P(A \mid B_k)}{\displaystyle\sum_{i=1}^{n} P(B_i)\,P(A \mid B_i)}.$$

*(Special 2-event case with partition $\{B, B^c\}$:)*
$$P(B \mid A) = \frac{P(B)\,P(A \mid B)}{P(B)\,P(A \mid B) + P(B^c)\,P(A \mid B^c)}.$$

### 4.2 Complete Derivation

1. By the definition of conditional probability (since $P(A) > 0$):
   $$P(B_k \mid A) = \frac{P(B_k \cap A)}{P(A)}.$$
2. Rewrite the numerator using the multiplication rule:
   $$P(B_k \cap A) = P(B_k)\,P(A \mid B_k).$$
3. Rewrite the denominator using the Law of Total Probability:
   $$P(A) = \sum_{i=1}^{n} P(B_i)\,P(A \mid B_i).$$
4. Substitute steps 2 and 3 into step 1:
   $$P(B_k \mid A) = \frac{P(B_k)\,P(A \mid B_k)}{\displaystyle\sum_{i=1}^{n} P(B_i)\,P(A \mid B_i)}. \qquad \blacksquare$$

*(Sanity check: summing $P(B_k \mid A)$ over all $k = 1, \ldots, n$ gives $\dfrac{\sum_k P(B_k)P(A \mid B_k)}{\sum_i P(B_i)P(A \mid B_i)} = 1$, confirming that the posteriors form a valid probability distribution over the hypotheses.)*

### 4.3 Bayesian Terminology

| Term | Notation | Meaning |
| :--- | :--- | :--- |
| **Prior probability** | $P(B_k)$ | Initial belief in hypothesis $B_k$ *before* observing evidence $A$ |
| **Likelihood** | $P(A \mid B_k)$ | Probability of observing evidence $A$ *if* hypothesis $B_k$ were true |
| **Joint probability** | $P(B_k \cap A) = P(B_k)\,P(A \mid B_k)$ | Probability that both $B_k$ happens and $A$ is observed |
| **Marginal likelihood (evidence)** | $P(A) = \sum_i P(B_i)\,P(A \mid B_i)$ | Overall probability of observing $A$ across all possible hypotheses |
| **Posterior probability** | $P(B_k \mid A)$ | Updated belief in hypothesis $B_k$ *after* observing evidence $A$ |

A compact way to remember Bayes' rule is:
$$\text{Posterior} = \frac{\text{Prior} \times \text{Likelihood}}{\text{Evidence}} \propto \text{Prior} \times \text{Likelihood}.$$

---

## 5. Odds Form and Likelihood Ratio

For a binary hypothesis ($B$ versus $B^c$), define the **odds** of an event as $O(B) = \dfrac{P(B)}{P(B^c)}$. Dividing Bayes' theorem for $B$ by Bayes' theorem for $B^c$ cancels the denominator $P(A)$ cleanly:
$$\underbrace{\frac{P(B \mid A)}{P(B^c \mid A)}}_{\text{Posterior Odds}} = \underbrace{\frac{P(B)}{P(B^c)}}_{\text{Prior Odds}} \times \underbrace{\frac{P(A \mid B)}{P(A \mid B^c)}}_{\text{Likelihood Ratio (Bayes Factor)}}.$$

To convert posterior odds $O$ back to a probability, use $P = \dfrac{O}{1 + O}$.

This form is extraordinarily useful for mental checks: if a test has sensitivity $98\%$ and false-positive rate $5\%$, its likelihood ratio is $0.98 / 0.05 = 19.6$. It multiplies the *odds* by about $20$, **not** the probability! If the prior odds were tiny (say $1 : 199$), multiplying by $19.6$ still leaves odds below $1 : 10$.

---

## 6. Sequential Bayesian Updating

When two pieces of evidence $E_1$ and $E_2$ arrive one after the other, **yesterday's posterior becomes today's prior**:

1. Start with prior $P(B_k)$.
2. Observe $E_1$ and update:
   $$P(B_k \mid E_1) = \frac{P(B_k)\,P(E_1 \mid B_k)}{\sum_i P(B_i)\,P(E_1 \mid B_i)}.$$
3. Observe $E_2$ and use $P(B_k \mid E_1)$ as the new prior, conditioning on $E_1$ throughout:
   $$P(B_k \mid E_1 \cap E_2) = \frac{P(B_k \mid E_1)\,P(E_2 \mid B_k \cap E_1)}{\sum_i P(B_i \mid E_1)\,P(E_2 \mid B_i \cap E_1)}.$$

If $E_1$ and $E_2$ are **conditionally independent given each hypothesis $B_i$**—meaning $P(E_2 \mid B_i \cap E_1) = P(E_2 \mid B_i)$—then the sequential update produces the *exact same* posterior as updating with both pieces of evidence simultaneously in one step:
$$P(B_k \mid E_1 \cap E_2) = \frac{P(B_k)\,P(E_1 \mid B_k)\,P(E_2 \mid B_k)}{\sum_i P(B_i)\,P(E_1 \mid B_i)\,P(E_2 \mid B_i)}.$$

**Proof.** Substitute $P(B_k \mid E_1) = \dfrac{P(B_k)P(E_1 \mid B_k)}{P(E_1)}$ into step 3. The constant $P(E_1)$ appears in every term of both numerator and denominator and cancels immediately, leaving the simultaneous formula. $\blacksquare$

*(Caution: Conditional independence given $B_i$ does NOT mean $E_1$ and $E_2$ are unconditionally independent! Two positive medical tests on the same person are strongly correlated overall—knowing the first was positive raises the chance the patient is sick, which raises the chance the second is positive—even though, once you know the patient's true disease status, the two lab runs have independent errors.)*

---

## 7. Fully Worked Examples

### Example 1: Medical Testing, Base-Rate Fallacy, and Sequential Re-Testing

A rare disease affects $0.5\%$ of a population. A diagnostic test has:
- **Sensitivity (true positive rate):** $P(+ \mid D) = 0.98$
- **Specificity (true negative rate):** $P(- \mid D^c) = 0.95$, so the **false positive rate** is $P(+ \mid D^c) = 1 - 0.95 = 0.05$.

**(a)** A randomly selected person tests positive. What is the probability they actually have the disease?
**(b)** A second, conditionally independent run of the same test on that person is also positive. What is the updated probability they have the disease?

**Solution.**

**(a) First positive test:**
Prior partition: $P(D) = 0.005 = \frac{5}{1000}$, $P(D^c) = 0.995 = \frac{995}{1000}$.

Compute the joint probabilities (numerator terms):
- True positive branch: $P(D \cap +) = P(D)\,P(+ \mid D) = \frac{5}{1000} \cdot \frac{98}{100} = \frac{490}{100000} = 0.00490$.
- False positive branch: $P(D^c \cap +) = P(D^c)\,P(+ \mid D^c) = \frac{995}{1000} \cdot \frac{5}{100} = \frac{4975}{100000} = 0.04975$.

By the Law of Total Probability:
$$P(+) = 0.00490 + 0.04975 = 0.05465 = \frac{5465}{100000} = \frac{1093}{20000}.$$

By Bayes' theorem:
$$P(D \mid +) = \frac{0.00490}{0.05465} = \frac{490}{5465} = \frac{98}{1093} \approx 0.0897 \text{ (only } 8.97\%\text{!)}.$$

> [!IMPORTANT]
> **The Base-Rate Fallacy:** Even with a "98% accurate" test, over **91%** of positive results are false alarms! Why? Because healthy people outnumber sick people $199$-to-$1$. Out of $100{,}000$ people, $500$ are sick (yielding $490$ true positives), while $99{,}500$ are healthy (yielding $4{,}975$ false positives). The false positives swamp the true positives simply because the **base rate** $P(D) = 0.005$ is tiny.

**(b) Second independent positive test (sequential updating):**
Use the posterior from (a) as the new prior: $P_{\text{new}}(D) = \frac{98}{1093}$ and $P_{\text{new}}(D^c) = 1 - \frac{98}{1093} = \frac{995}{1093}$.

$$P(D \mid +, +) = \frac{\frac{98}{1093} \cdot \frac{98}{100}}{\frac{98}{1093} \cdot \frac{98}{100} + \frac{995}{1093} \cdot \frac{5}{100}} = \frac{98 \times 98}{98 \times 98 + 995 \times 5} = \frac{9604}{9604 + 4975} = \frac{9604}{14579} \approx 0.6588 \text{ (} 65.88\%\text{)}.$$

*(Cross-check via simultaneous update: $\frac{0.005 \times 0.98^2}{0.005 \times 0.98^2 + 0.995 \times 0.05^2} = \frac{0.004802}{0.004802 + 0.0024875} = \frac{0.004802}{0.0072895} = \frac{9604}{14579}$. Exact match!)*

---

### Example 2: Multi-Plant Manufacturing Defects

Three plants supply bolts to an assembly line:
- Plant $A$ produces $30\%$ of total output, with a $2\%$ defect rate.
- Plant $B$ produces $45\%$ of total output, with a $3\%$ defect rate.
- Plant $C$ produces $25\%$ of total output, with a $6\%$ defect rate.

**(a)** Find the probability that a randomly selected bolt is defective.
**(b)** Given that the selected bolt is defective, find the posterior probability that it came from each plant.

**Solution.**
Organize every number cleanly in a Bayes table:

| Hypothesis ($H_i$) | Prior $P(H_i)$ | Likelihood $P(D \mid H_i)$ | Joint $P(H_i \cap D)$ | Posterior $P(H_i \mid D)$ |
| :--- | :--- | :--- | :--- | :--- |
| Plant $A$ | $0.30$ | $0.02$ | $0.0060 = \frac{3}{500}$ | $\frac{0.0060}{0.0345} = \frac{4}{23} \approx 0.1739$ |
| Plant $B$ | $0.45$ | $0.03$ | $0.0135 = \frac{27}{2000}$ | $\frac{0.0135}{0.0345} = \frac{9}{23} \approx 0.3913$ |
| Plant $C$ | $0.25$ | $0.06$ | $0.0150 = \frac{3}{200}$ | $\frac{0.0150}{0.0345} = \frac{10}{23} \approx 0.4348$ |
| **Total** | **$1.00$** | — | **$P(D) = 0.0345 = \frac{69}{2000}$** | **$\frac{23}{23} = 1.0000$** |

- **(a)** $P(D) = 0.0060 + 0.0135 + 0.0150 = 0.0345$ ($3.45\%$).
- **(b)** Convert decimals cleanly by multiplying numerator and denominator by $2000$ (or dividing by $0.0015$):
  - $P(A \mid D) = \dfrac{60}{345} = \dfrac{4}{23} \approx 0.1739$.
  - $P(B \mid D) = \dfrac{135}{345} = \dfrac{9}{23} \approx 0.3913$.
  - $P(C \mid D) = \dfrac{150}{345} = \dfrac{10}{23} \approx 0.4348$.

Check: $\frac{4 + 9 + 10}{23} = \frac{23}{23} = 1$. Notice Plant $C$ makes the *smallest* share of bolts ($25\%$), yet accounts for the *largest* share of defects ($43.48\%$) because its defect rate is triple Plant $A$'s and double Plant $B$'s.

---

### Example 3: Naive Bayes Email Spam Filter

Suppose $25\%$ of incoming emails are Spam ($S$) and $75\%$ are legitimate Ham ($H$). Two keywords appear with these conditional probabilities:
- $P(\text{"urgent"} \mid S) = 0.40$, $\quad P(\text{"urgent"} \mid H) = 0.05$.
- $P(\text{"prize"} \mid S) = 0.30$, $\quad P(\text{"prize"} \mid H) = 0.01$.

Assuming the two words occur conditionally independently given the email class (the **Naive Bayes** assumption), find:
**(a)** $P(S \mid \text{"urgent"})$,
**(b)** $P(S \mid \text{"urgent"} \cap \text{"prize"})$.

**Solution.**
Let $U = \text{"urgent"}$ and $W = \text{"prize"}$. Priors: $P(S) = \frac{1}{4}$, $P(H) = \frac{3}{4}$.

- **(a) Seeing only "urgent":**
  $$P(U) = \frac{1}{4}(0.40) + \frac{3}{4}(0.05) = 0.10 + 0.0375 = 0.1375 = \frac{11}{80}.$$
  $$P(S \mid U) = \frac{0.10}{0.1375} = \frac{8}{11} \approx 0.7273.$$
  *(Odds check: prior odds $= \frac{1/4}{3/4} = \frac{1}{3}$. Likelihood ratio $= \frac{0.40}{0.05} = 8$. Posterior odds $= \frac{8}{3} \implies P = \frac{8/3}{1 + 8/3} = \frac{8}{11}$. Identical!)*

- **(b) Seeing both "urgent" and "prize":**
  Using the simultaneous update under conditional independence:
  - $P(S)\,P(U \mid S)\,P(W \mid S) = \frac{1}{4} \cdot \frac{4}{10} \cdot \frac{3}{10} = \frac{3}{100} = 0.030000$.
  - $P(H)\,P(U \mid H)\,P(W \mid H) = \frac{3}{4} \cdot \frac{5}{100} \cdot \frac{1}{100} = \frac{15}{40000} = \frac{3}{8000} = 0.000375$.
  - $P(U \cap W) = \frac{240}{8000} + \frac{3}{8000} = \frac{243}{8000} = 0.030375$.
  $$P(S \mid U \cap W) = \frac{240/8000}{243/8000} = \frac{240}{243} = \frac{80}{81} \approx 0.9877.$$
  Seeing "prize" multiplied the odds by another factor of $\frac{0.30}{0.01} = 30$, pushing odds from $\frac{8}{3}$ to $80 : 1$, i.e., $98.77\%$ spam!

---

### Example 4: Two-Urn Ball Transfer

Urn 1 contains $4$ red and $6$ blue balls ($10$ total). Urn 2 contains $5$ red and $3$ blue balls ($8$ total). One ball is drawn uniformly at random from Urn 1 and transferred (unseen) into Urn 2. Then one ball is drawn uniformly at random from Urn 2.

**(a)** Find the probability that the ball drawn from Urn 2 is red ($R_2$).
**(b)** Given that the ball drawn from Urn 2 is red, find the probability that the transferred ball was red ($T_R$).

**Solution.**
The partition is the color of the transferred ball: $T_R$ (transferred red) and $T_B$ (transferred blue).
- Priors: $P(T_R) = \frac{4}{10} = \frac{2}{5}$ and $P(T_B) = \frac{6}{10} = \frac{3}{5}$.
- Likelihoods (after transfer, Urn 2 has $8 + 1 = 9$ balls):
  - If $T_R$ happened, Urn 2 has $6$ red and $3$ blue $\implies P(R_2 \mid T_R) = \frac{6}{9} = \frac{2}{3}$.
  - If $T_B$ happened, Urn 2 has $5$ red and $4$ blue $\implies P(R_2 \mid T_B) = \frac{5}{9}$.

- **(a) Law of Total Probability:**
  $$P(R_2) = \frac{4}{10} \cdot \frac{6}{9} + \frac{6}{10} \cdot \frac{5}{9} = \frac{24 + 30}{90} = \frac{54}{90} = \frac{3}{5} = 0.60.$$

- **(b) Bayes' Theorem:**
  $$P(T_R \mid R_2) = \frac{24/90}{54/90} = \frac{24}{54} = \frac{4}{9} \approx 0.4444.$$

*(Intuition check: prior chance of transferring red was $0.40$; seeing a red ball come out of Urn 2 gives mild evidence in favor of $T_R$, nudging it up from $0.40$ to $0.4444$.)*

---

### Example 5: The Monty Hall Problem via Bayes' Theorem

A prize car is placed uniformly behind one of three doors ($C_1, C_2, C_3$). You pick **Door 1**. The host, who knows where the car is, always opens a *different* door showing a goat (if you picked the car, the host chooses randomly between the two goat doors with probability $\frac{1}{2}$ each). Suppose the host opens **Door 3** (event $H_3$). Using Bayes' theorem, find $P(C_1 \mid H_3)$ and $P(C_2 \mid H_3)$. Should you switch?

**Solution.**
- Priors: $P(C_1) = P(C_2) = P(C_3) = \frac{1}{3}$.
- Likelihoods of the host opening Door 3 (given you picked Door 1):
  - $P(H_3 \mid C_1) = \frac{1}{2}$ (car behind Door 1; host picks Door 2 or Door 3 equally).
  - $P(H_3 \mid C_2) = 1$ (car behind Door 2; host *cannot* open Door 1 or Door 2, so *must* open Door 3).
  - $P(H_3 \mid C_3) = 0$ (car behind Door 3; host never reveals the car).

Compute the evidence $P(H_3)$:
$$P(H_3) = \frac{1}{3}\cdot\frac{1}{2} + \frac{1}{3}\cdot 1 + \frac{1}{3}\cdot 0 = \frac{1}{6} + \frac{1}{3} = \frac{1}{2}.$$

Compute the posteriors:
$$P(C_1 \mid H_3) = \frac{\frac{1}{3}\cdot\frac{1}{2}}{\frac{1}{2}} = \frac{1}{3}, \qquad P(C_2 \mid H_3) = \frac{\frac{1}{3}\cdot 1}{\frac{1}{2}} = \frac{2}{3}, \qquad P(C_3 \mid H_3) = 0.$$

**Always switch!** Switching doubles your probability of winning from $\frac{1}{3}$ to $\frac{2}{3}$. The host's choice is *not* blind—when the car is behind Door 2, the host concentrates $100\%$ of the probability mass onto opening Door 3.

---

### Example 6: Biased Coin and Unreliable Witness (Noisy Binary Channel)

A biased coin lands Heads with probability $P(H) = \frac{1}{3}$ and Tails with $P(T) = \frac{2}{3}$. A witness tells the truth with probability $\frac{3}{4}$ and lies with probability $\frac{1}{4}$ (independently of the coin outcome). If the witness reports "Heads" ($R_H$), what is the probability the coin actually landed Heads?

**Solution.**
- Priors: $P(H) = \frac{1}{3}$, $P(T) = \frac{2}{3}$.
- Likelihoods:
  - $P(R_H \mid H) = P(\text{truth}) = \frac{3}{4}$.
  - $P(R_H \mid T) = P(\text{lie}) = \frac{1}{4}$.

Total probability of reporting Heads:
$$P(R_H) = \frac{1}{3}\cdot\frac{3}{4} + \frac{2}{3}\cdot\frac{1}{4} = \frac{3}{12} + \frac{2}{12} = \frac{5}{12}.$$

Posterior probability:
$$P(H \mid R_H) = \frac{3/12}{5/12} = \frac{3}{5} = 0.60.$$

*(Note: For a **fair** coin $P(H) = P(T) = \frac{1}{2}$, the prior cancels out and $P(H \mid R_H)$ simply equals the witness's truth-telling probability $\frac{3}{4}$. When the coin is biased, the prior pulls the posterior toward Tails—from $0.75$ down to $0.60$!)*

---

## 8. Common Mistakes and Misconceptions

1. **Ignoring the prior (base-rate fallacy).**
   - *Why students fall for it:* Assuming $P(D \mid +) \approx P(+ \mid D)$ ("98% sensitive means 98% chance I have it").
   - *Fix:* Always multiply the likelihood by the prior $P(D)$ and compare against $P(D^c)P(+ \mid D^c)$.

2. **Forgetting to check that $\{B_i\}$ is a valid partition.**
   - *Why students fall for it:* Using non-exhaustive events (so $\sum P(B_i) < 1$) or overlapping events (double-counting probability in the denominator).
   - *Fix:* Explicitly verify $\sum_i P(B_i) = 1$ and $B_i \cap B_j = \emptyset$ before setting up the Bayes table.

3. **Swapping $P(A \mid B_i)$ and $P(B_i \mid A)$ inside the formula.**
   - *Fix:* Notice the **conditioning pattern**: in the numerator and denominator sum, the partition event $B_i$ is *unconditioned* in $P(B_i)$ and on the *right* of the bar in $P(A \mid B_i)$. In the answer $P(B_k \mid A)$, $B_k$ moves to the *left* of the bar.

4. **Using counts directly without converting to probabilities in unequal-size groups.**
   - *Example trap:* "2000 scooter drivers, 4000 car drivers, 6000 truck drivers" — you must divide by $12{,}000$ to get priors $\frac{1}{6}, \frac{1}{3}, \frac{1}{2}$ (though notice the common factor $1/12{,}000$ cancels in Bayes' ratio, it does **not** cancel when computing the marginal $P(\text{accident})$!). Always normalize priors first to avoid losing track.

5. **Assuming conditional independence in sequential updating.**
   - *Fix:* Never multiply $P(E_1 \mid B_k) P(E_2 \mid B_k)$ unless the problem states (or physically justifies) that $E_1$ and $E_2$ are conditionally independent given $B_k$. If the second test merely copies the first test's mistake, $P(E_2 \mid B_k \cap E_1) = 1$ and repeating the test gives zero new information!

---

## 9. Exam Notes

### Memorisation Checklist

- [ ] Partition conditions: pairwise disjoint ($B_i \cap B_j = \emptyset$), exhaustive ($\bigcup B_i = \Omega$), and $P(B_i) > 0$.
- [ ] Law of Total Probability: $P(A) = \sum_{i=1}^{n} P(B_i)\,P(A \mid B_i)$.
- [ ] Bayes' theorem: $P(B_k \mid A) = \dfrac{P(B_k)\,P(A \mid B_k)}{\sum_{i=1}^{n} P(B_i)\,P(A \mid B_i)}$.
- [ ] Terminology: prior $P(B_k)$, likelihood $P(A \mid B_k)$, evidence $P(A)$, posterior $P(B_k \mid A)$.
- [ ] Odds form: Posterior odds $=$ Prior odds $\times$ Likelihood ratio; probability $= \text{odds}/(1 + \text{odds})$.
- [ ] Always build a 5-column Bayes table (Hypothesis, Prior, Likelihood, Joint, Posterior) and check that Priors sum to $1$ and Posteriors sum to $1$.
- [ ] Sequential updating: posterior after $E_1$ becomes the prior for $E_2$.

### Likely Exam Questions and Short Answers

1. **Q: State and prove Bayes' theorem for a partition $\{B_1, \ldots, B_n\}$ of $\Omega$.**
   **A:** From conditional probability, $P(B_k \mid A) = \frac{P(B_k \cap A)}{P(A)}$. Rewrite the numerator via the multiplication rule as $P(B_k)P(A \mid B_k)$ and expand the denominator via the Law of Total Probability as $\sum_{i=1}^n P(B_i)P(A \mid B_i)$ (using the disjoint decomposition $A = \bigcup_{i=1}^n (A \cap B_i)$).

2. **Q: Why can a diagnostic test with 99% sensitivity and 99% specificity still have a low positive predictive value $P(D \mid +)$?**
   **A:** When disease prevalence $P(D)$ is very small (say $0.1\%$), the huge healthy population generates roughly $10\times$ more false positives ($0.999 \times 0.01 \approx 0.00999$) than true positives ($0.001 \times 0.99 = 0.00099$), making $P(D \mid +) \approx 9\%$. This is the base-rate fallacy.

3. **Q: In the Monty Hall problem, why isn't $P(C_1 \mid H_3) = \frac{1}{2}$?**
   **A:** Because the host's choice of door depends on where the car is hidden: $P(H_3 \mid C_2) = 1$ whereas $P(H_3 \mid C_1) = \frac{1}{2}$. By Bayes' theorem, the posterior favors Door 2 by a $2:1$ ratio ($P(C_2 \mid H_3) = \frac{2}{3}$, $P(C_1 \mid H_3) = \frac{1}{3}$).

4. **Q: Under what condition does sequential Bayesian updating equal a single joint update multiplying likelihoods?**
   **A:** When the evidence events $E_1, E_2$ are *conditionally independent given each hypothesis $B_i$*, i.e., $P(E_2 \mid B_i \cap E_1) = P(E_2 \mid B_i)$.

5. **Q: What quick arithmetic check should you perform on every Bayes table?**
   **A:** Verify that (1) all priors sum to $1$, (2) each joint value equals prior $\times$ likelihood, (3) the evidence $P(A)$ equals the sum of the joint column, and (4) all posteriors sum to $1$.
