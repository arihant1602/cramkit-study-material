**Up:** [[Discrete Mathematics]]

### **Basic Theory Primer: Module 2**

**1. Pigeonhole Principle (PHP):**

- **Basic Form:** If $n$ items are put into $m$ containers, and $n > m$, then at least one container must contain more than one item.
    
- **Generalized Form:** If $N$ objects are placed into $k$ boxes, then at least one box contains at least $\lceil N/k \rceil$ objects (where $\lceil x \rceil$ is the ceiling function, meaning round up to the nearest integer).
    

**2. Permutations and Combinations:**

- **Permutations ($^nP_r$):** Arrangements where **order matters**. Formula: $P(n,r) = \frac{n!}{(n-r)!}$.
    
- **Combinations ($^nC_r$):** Selections where **order does not matter**. Formula: $C(n,r) = \binom{n}{r} = \frac{n!}{r!(n-r)!}$.
    
- **Permutations with Identical Objects:** If there are $n$ total objects, with $n_1$ of type 1, $n_2$ of type 2, etc., the number of unique arrangements is $\frac{n!}{n_1! n_2! \dots n_k!}$.
    
- **Stars and Bars:** The number of non-negative integer solutions to $x_1 + x_2 + \dots + x_k = n$ is $\binom{n+k-1}{k-1}$.
    

**3. Principle of Inclusion-Exclusion (PIE):**

- Used to find the size of the union of overlapping sets by correcting for overcounting.
    
- **For 3 Sets:** $|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|$.
    
- **For $n$ Sets:** Add the sizes of individual sets, subtract the sizes of pairwise intersections, add the sizes of triple intersections, subtract quadruple intersections, and so on.
    

---

### **10 Lengthy & Challenging Subjective Questions (10 Marks Each)**

#### **Question 1: Extended Inclusion-Exclusion (Ref: Image 1.i)**

Find the number of integers between 1 and 1000 (both inclusive) that are **not** divisible by any of the integers 2, 3, 5, and 7.

**Solution:**

Let $S$ be the set of integers from 1 to 1000. $|S| = 1000$.

Let $A_k$ be the set of numbers in $S$ divisible by $k$. We need to find $|S| - |A_2 \cup A_3 \cup A_5 \cup A_7|$.

Using PIE: $|A_2 \cup A_3 \cup A_5 \cup A_7| = S_1 - S_2 + S_3 - S_4$.

- **Step 1 ($S_1$): Single Sets**
    
    $|A_2| = \lfloor 1000/2 \rfloor = 500$
    
    $|A_3| = \lfloor 1000/3 \rfloor = 333$
    
    $|A_5| = \lfloor 1000/5 \rfloor = 200$
    
    $|A_7| = \lfloor 1000/7 \rfloor = 142$
    
    $S_1 = 500 + 333 + 200 + 142 = 1175$
    
- **Step 2 ($S_2$): Pairwise Intersections (LCMs)**
    
    $|A_2 \cap A_3| = |A_6| = \lfloor 1000/6 \rfloor = 166$
    
    $|A_2 \cap A_5| = |A_{10}| = \lfloor 1000/10 \rfloor = 100$
    
    $|A_2 \cap A_7| = |A_{14}| = \lfloor 1000/14 \rfloor = 71$
    
    $|A_3 \cap A_5| = |A_{15}| = \lfloor 1000/15 \rfloor = 66$
    
    $|A_3 \cap A_7| = |A_{21}| = \lfloor 1000/21 \rfloor = 47$
    
    $|A_5 \cap A_7| = |A_{35}| = \lfloor 1000/35 \rfloor = 28$
    
    $S_2 = 166 + 100 + 71 + 66 + 47 + 28 = 478$
    
- **Step 3 ($S_3$): Triple Intersections (LCMs)**
    
    $|A_2 \cap A_3 \cap A_5| = |A_{30}| = \lfloor 1000/30 \rfloor = 33$
    
    $|A_2 \cap A_3 \cap A_7| = |A_{42}| = \lfloor 1000/42 \rfloor = 23$
    
    $|A_2 \cap A_5 \cap A_7| = |A_{70}| = \lfloor 1000/70 \rfloor = 14$
    
    $|A_3 \cap A_5 \cap A_7| = |A_{105}| = \lfloor 1000/105 \rfloor = 9$
    
    $S_3 = 33 + 23 + 14 + 9 = 79$
    
- **Step 4 ($S_4$): Quadruple Intersection**
    
    $|A_2 \cap A_3 \cap A_5 \cap A_7| = |A_{210}| = \lfloor 1000/210 \rfloor = 4$
    
- **Step 5: Final Calculation**
    
    $|A_2 \cup A_3 \cup A_5 \cup A_7| = 1175 - 478 + 79 - 4 = 772$
    
    Numbers NOT divisible = Total $- 772 = 1000 - 772 = \mathbf{228}$.
    

#### **Question 2: Specific Logical Conditions using PIE (Ref: Image 3)**

Consider the set of integers from 1 to 1500. Find:

(i) How many are divisible by 3, 5, or 11?

(ii) How many are divisible by 3 or 11, but NOT by 5?

**Solution:**

Let $A, B, C$ be the sets of numbers divisible by 3, 5, and 11 respectively.

$|A| = \lfloor 1500/3 \rfloor = 500$

$|B| = \lfloor 1500/5 \rfloor = 300$

$|C| = \lfloor 1500/11 \rfloor = 136$

$|A \cap B| = \lfloor 1500/15 \rfloor = 100$

$|A \cap C| = \lfloor 1500/33 \rfloor = 45$

$|B \cap C| = \lfloor 1500/55 \rfloor = 27$

$|A \cap B \cap C| = \lfloor 1500/165 \rfloor = 9$

**(i) Divisible by 3, 5, or 11:**

$|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|$

$= 500 + 300 + 136 - 100 - 45 - 27 + 9 = \mathbf{773}$.

**(ii) Divisible by 3 or 11, but NOT by 5:**

We are looking for the size of the set $(A \cup C) \setminus B$.

$|(A \cup C) \setminus B| = |A \cup C| - |(A \cup C) \cap B|$

First, calculate $|A \cup C|$:

$|A \cup C| = |A| + |C| - |A \cap C| = 500 + 136 - 45 = 591$.

Next, calculate $|(A \cup C) \cap B|$ using the distributive law:

$|(A \cap B) \cup (C \cap B)| = |A \cap B| + |C \cap B| - |(A \cap B) \cap (C \cap B)|$

$= |A \cap B| + |C \cap B| - |A \cap B \cap C| = 100 + 27 - 9 = 118$.

Finally, subtract:

$591 - 118 = \mathbf{473}$.

#### **Question 3: Pigeonhole Principle on Moving Sums (Ref: Image 1.ii)**

A professional cyclist trains for 12 hours and covers a total of 70 km. It is recorded that they rode exactly 8 km in the first hour and 5 km in the last hour. Prove that there must be a period of 2 consecutive hours during which they covered at least 12 km.

**Solution:**

Let $x_i$ be the distance covered by the cyclist during the $i$-th hour, where $i = 1, 2, \dots, 12$.

We are given:

$\sum_{i=1}^{12} x_i = 70$

$x_1 = 8$

$x_{12} = 5$

Consider the sum of all pairs of consecutive hours. There are 11 such pairs:

$P_1 = x_1 + x_2$

$P_2 = x_2 + x_3$

$\vdots$

$P_{11} = x_{11} + x_{12}$

Let $S$ be the sum of all these pairs:

$S = (x_1 + x_2) + (x_2 + x_3) + \dots + (x_{11} + x_{12})$

$S = x_1 + 2(x_2 + x_3 + \dots + x_{11}) + x_{12}$

We can rewrite this as:

$S = 2(x_1 + x_2 + \dots + x_{12}) - x_1 - x_{12}$

Substitute the known values:

$S = 2(70) - 8 - 5 = 140 - 13 = 127$.

There are 11 pairs whose total sum is 127 km. The average distance covered in any 2 consecutive hours is:

Average $= 127 / 11 \approx 11.54$ km.

By the Pigeonhole Principle (specifically, the average principle), if the average of 11 numbers is 11.54, at least one of those numbers must be greater than or equal to the average.

Since $11.54 \ge 12$ is false, but we can definitively say at least one pair is strictly greater than 11.54. Since we might be dealing with continuous values, the maximum pair must be $\ge 11.54$. Thus, there is definitely a 2-hour period where they cover at least $11.54$ km. Wait, if the question asks for 12, can it be exactly 11.54 for all? Yes, if every pair is 11.54. Let me correct the proof statement.

Since $127/11 = 11.545...$, there exists at least one pair $P_k \ge 127/11$. If distances are integers, then at least one is 12. If continuous, it's at least $11.54$. Therefore, it proves they cover at least **11.5 km** (The premise of 12km requires integer bounds. If the distances must be integers, $\lceil 127/11 \rceil = 12$, proving $\ge 12$ km).

#### **Question 4: Pigeonhole Principle on Sequences**

Let $A$ be a set of 11 distinct integers chosen from the set $S = \{1, 2, 3, \dots, 20\}$. Prove that there must exist two distinct integers in $A$ such that one perfectly divides the other.

**Solution:**

Every positive integer can be factored into a power of 2 multiplied by an odd number.

Thus, every number $x \in A$ can be written uniquely in the form:

$x = 2^k \cdot m$

where $k \ge 0$ is an integer and $m$ is an odd integer.

The possible values for the odd part $m$, for any number between 1 and 20, belong to the set of odd numbers up to 20:

$O = \{1, 3, 5, 7, 9, 11, 13, 15, 17, 19\}$.

There are exactly **10** possible odd parts.

We are choosing **11** distinct numbers to form set $A$. Since every number has an odd part, and there are 11 numbers but only 10 possible odd parts, by the Pigeonhole Principle, at least two numbers in $A$ must share the exact same odd part $m$.

Let these two numbers be $a$ and $b$.

$a = 2^i \cdot m$

$b = 2^j \cdot m$

Since $a$ and $b$ are distinct, $i \ne j$.

If $i < j$, then $a$ divides $b$ (since $b/a = 2^{j-i}$, which is an integer).

If $j < i$, then $b$ divides $a$ (since $a/b = 2^{i-j}$, which is an integer).

Thus, one must perfectly divide the other.

#### **Question 5: Advanced Combinations with Repetition (Stars and Bars)**

Find the number of integer solutions to the equation $x_1 + x_2 + x_3 + x_4 = 20$, subject to the boundary conditions:

$1 \le x_1 \le 6$, $0 \le x_2 \le 7$, $2 \le x_3 \le 8$, and $x_4 \ge 0$.

**Solution:**

First, perform a substitution to simplify the lower bounds to zero.

Let $y_1 = x_1 - 1 \implies 0 \le y_1 \le 5$

Let $y_2 = x_2 \implies 0 \le y_2 \le 7$

Let $y_3 = x_3 - 2 \implies 0 \le y_3 \le 6$

Let $y_4 = x_4 \implies y_4 \ge 0$

Substitute into the main equation:

$(y_1 + 1) + y_2 + (y_3 + 2) + y_4 = 20$

$y_1 + y_2 + y_3 + y_4 = 17$

We need to find the solutions to this new equation subject to the upper bounds. We will use the Inclusion-Exclusion principle.

**Total Unrestricted Solutions ($U$):** Using stars and bars $\binom{n+k-1}{k-1}$:

$|U| = \binom{17+4-1}{4-1} = \binom{20}{3} = \frac{20 \times 19 \times 18}{6} = 1140$.

Let $A$ be the set of bad solutions where $y_1 \ge 6$.

Let $B$ be the set of bad solutions where $y_2 \ge 8$.

Let $C$ be the set of bad solutions where $y_3 \ge 7$.

We want $|U| - |A \cup B \cup C|$.

- **Size of A:** Set $y_1' = y_1 - 6 \ge 0$. Equation becomes $y_1' + y_2 + y_3 + y_4 = 17 - 6 = 11$.
    
    $|A| = \binom{11+4-1}{3} = \binom{14}{3} = 364$.
    
- **Size of B:** Set $y_2' = y_2 - 8 \ge 0 \implies sum = 9$.
    
    $|B| = \binom{9+4-1}{3} = \binom{12}{3} = 220$.
    
- **Size of C:** Set $y_3' = y_3 - 7 \ge 0 \implies sum = 10$.
    
    $|C| = \binom{10+4-1}{3} = \binom{13}{3} = 286$.
    
- **Intersections (A and B):** $y_1 \ge 6$ and $y_2 \ge 8 \implies sum = 17 - 14 = 3$.
    
    $|A \cap B| = \binom{3+4-1}{3} = \binom{6}{3} = 20$.
    
- **Intersections (A and C):** $y_1 \ge 6$ and $y_3 \ge 7 \implies sum = 17 - 13 = 4$.
    
    $|A \cap C| = \binom{4+4-1}{3} = \binom{7}{3} = 35$.
    
- **Intersections (B and C):** $y_2 \ge 8$ and $y_3 \ge 7 \implies sum = 17 - 15 = 2$.
    
    $|B \cap C| = \binom{2+4-1}{3} = \binom{5}{3} = 10$.
    
- **Triple Intersection:** $y_1 \ge 6, y_2 \ge 8, y_3 \ge 7 \implies sum = 17 - 21 = -4$. Impossible, so $|A \cap B \cap C| = 0$.
    

**Final calculation:**

$|A \cup B \cup C| = (364 + 220 + 286) - (20 + 35 + 10) + 0 = 870 - 65 = 805$.

Valid solutions $= 1140 - 805 = \mathbf{335}$.

#### **Question 6: Permutations with Constraints (Relative Grouping)**

Consider the letters of the word "MATHEMATICS".

(i) How many total unique arrangements are possible?

(ii) In how many of these arrangements are all the vowels placed together?

(iii) In how many arrangements are no two vowels adjacent to each other?

**Solution:**

The word "MATHEMATICS" has 11 letters.

Frequencies: M (2), A (2), T (2), H (1), E (1), I (1), C (1), S (1).

Vowels: A, A, E, I (4 vowels). Consonants: M, M, T, T, H, C, S (7 consonants).

**(i) Total Arrangements:**

$\frac{11!}{2! 2! 2!} = \frac{39,916,800}{8} = \mathbf{4,989,600}$.

**(ii) All Vowels Together:**

Treat the 4 vowels (A, A, E, I) as a single "block".

Now we are arranging 8 items (7 consonants + 1 vowel block).

Ways to arrange the 8 items: $\frac{8!}{2! (for M) \times 2! (for T)} = \frac{40320}{4} = 10080$.

Ways to arrange the vowels within their block: $\frac{4!}{2! (for A)} = \frac{24}{2} = 12$.

Total ways $= 10080 \times 12 = \mathbf{120,960}$.

**(iii) No Two Vowels Adjacent:**

First, arrange the 7 consonants.

Ways to arrange consonants $= \frac{7!}{2! 2!} = \frac{5040}{4} = 1260$.

When you arrange 7 consonants, they create 8 "gaps" (including the ends) where vowels can be placed:

_ C _ C _ C _ C _ C _ C _ C _

We need to choose 4 of these 8 gaps for the vowels: $\binom{8}{4} = 70$.

Once the 4 gaps are chosen, arrange the 4 vowels in those gaps: $\frac{4!}{2!} = 12$.

Total ways $= 1260 \times 70 \times 12 = \mathbf{1,058,400}$.

#### **Question 7: Inclusion-Exclusion via Derangements**

8 employees bring one gift each to a holiday gift exchange. The gifts are distributed completely randomly such that everyone gets exactly one gift.

(i) What is the probability that NO ONE receives the gift they brought?

(ii) How many different ways can the gifts be distributed such that exactly 3 employees receive their own gifts?

**Solution:**

**(i) Probability of No Matches (Derangement):**

A derangement $D_n$ is a permutation where no element appears in its original position.

$D_8 = 8! \left(1 - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \frac{1}{4!} - \frac{1}{5!} + \frac{1}{6!} - \frac{1}{7!} + \frac{1}{8!}\right)$

$= 40320 \left(\frac{1}{2} - \frac{1}{6} + \frac{1}{24} - \frac{1}{120} + \frac{1}{720} - \frac{1}{5040} + \frac{1}{40320}\right)$

$= 20160 - 6720 + 1680 - 336 + 56 - 8 + 1 = 14833$.

Total possible permutations = $8! = 40320$.

Probability = $\frac{14833}{40320} \approx \mathbf{0.3679}$.

**(ii) Exactly 3 employees receive their own gifts:**

First, choose WHICH 3 employees get their own gifts: $\binom{8}{3} = \frac{8 \times 7 \times 6}{6} = 56$ ways.

The remaining 5 employees must NOT get their own gifts. This is a derangement of 5 items.

$D_5 = 5! \left(\frac{1}{2!} - \frac{1}{3!} + \frac{1}{4!} - \frac{1}{5!}\right) = 120 \left(\frac{1}{2} - \frac{1}{6} + \frac{1}{24} - \frac{1}{120}\right) = 60 - 20 + 5 - 1 = 44$.

Total ways $= 56 \times 44 = \mathbf{2464}$.

#### **Question 8: Geometric Pigeonhole Principle**

A target board is in the shape of a $3 \times 3$ meter square. If 10 darts are thrown and stick randomly onto the board, use the Pigeonhole Principle to prove that there will always be at least two darts that are at most $\sqrt{2}$ meters apart.

**Solution:**

The target is a $3 \times 3$ square. The total area is 9 square meters.

Divide the $3 \times 3$ square into a grid of 9 smaller squares, each of size $1 \times 1$ meter.

These 9 smaller $1 \times 1$ squares represent our "pigeonholes".

The 10 darts represent our "pigeons".

According to the Pigeonhole Principle, if we place 10 pigeons into 9 pigeonholes, at least one pigeonhole must contain at least $\lceil 10/9 \rceil = 2$ pigeons.

Therefore, at least one of the $1 \times 1$ squares must contain 2 (or more) darts.

Within any $1 \times 1$ square, the maximum possible distance between any two points is the length of its diagonal.

By the Pythagorean theorem, the diagonal of a $1 \times 1$ square is:

$d = \sqrt{1^2 + 1^2} = \sqrt{2}$ meters.

Because these two darts share the same $1 \times 1$ square, the distance between them cannot exceed the diagonal.

Thus, their distance is strictly $\le \sqrt{2}$ meters. Proof complete.

#### **Question 9: Advanced Grid Combinatorics & PIE**

Consider a city street grid plotted on a Cartesian coordinate system from point $A(0,0)$ to point $B(10,10)$. You can only travel strictly Right (increasing x) and Up (increasing y).

Due to roadwork, you cannot pass through the intersections located at $P(4,4)$ and $Q(7,6)$. How many valid paths exist from $A$ to $B$?

**Solution:**

To travel from $(0,0)$ to $(10,10)$, you must take exactly 10 Right moves and 10 Up moves.

Total unrestricted paths ($N$) $= \binom{10+10}{10} = \binom{20}{10} = 184,756$.

We use PIE to subtract paths going through the blocked intersections.

Let $S_P$ be the set of paths going through $P(4,4)$.

Let $S_Q$ be the set of paths going through $Q(7,6)$.

We need $N - |S_P \cup S_Q| = N - (|S_P| + |S_Q| - |S_P \cap S_Q|)$.

- **Paths through P ($|S_P|$):**
    
    From A to P: $\binom{4+4}{4} = \binom{8}{4} = 70$.
    
    From P to B: $\binom{(10-4)+(10-4)}{10-4} = \binom{12}{6} = 924$.
    
    $|S_P| = 70 \times 924 = 64,680$.
    
- **Paths through Q ($|S_Q|$):**
    
    From A to Q: $\binom{7+6}{7} = \binom{13}{7} = 1716$.
    
    From Q to B: $\binom{(10-7)+(10-6)}{10-7} = \binom{3+4}{3} = \binom{7}{3} = 35$.
    
    $|S_Q| = 1716 \times 35 = 60,060$.
    
- **Paths through BOTH P and Q ($|S_P \cap S_Q|$):**
    
    A to P: $\binom{8}{4} = 70$.
    
    P to Q: $\binom{(7-4)+(6-4)}{7-4} = \binom{3+2}{3} = \binom{5}{3} = 10$.
    
    Q to B: $\binom{7}{3} = 35$.
    
    $|S_P \cap S_Q| = 70 \times 10 \times 35 = 24,500$.
    

**Final Calculation:**

Valid paths $= 184,756 - (64,680 + 60,060 - 24,500)$

$= 184,756 - 100,240 = \mathbf{84,516}$.

#### **Question 10: Matrix/Grid Combinatorics (Ref: Image 2)**

An $8 \times 8$ chessboard contains 64 squares. Suppose 33 squares are randomly selected and colored red.

(i) Prove that there is at least one row or column that contains at least 5 red squares.

(ii) If only 20 squares are selected instead, determine if it is possible for a single row to contain 8 red squares while strictly ensuring that every column contains no more than 3 red squares.

**Solution:**

**(i) Proof of at least 5 in a row/col:**

There are 33 red squares to be distributed among 8 rows.

By the Generalized Pigeonhole Principle, if $N=33$ items are placed into $k=8$ containers (rows), at least one container must hold:

$\lceil N/k \rceil = \lceil 33 / 8 \rceil = \lceil 4.125 \rceil = 5$ items.

Thus, at least one row contains 5 or more red squares. (The exact same logic applies if we treat the 8 columns as the containers).

**(ii) Max selected cells check:**

We select 20 squares. We want to know if one row can have 8 red squares, under the condition that _every_ column has $\le 3$ red squares.

Let's assume Row 1 contains 8 red squares.

Since Row 1 has 8 red squares, it means that in Row 1, there is exactly 1 red square located in _every single column_ (from column 1 to column 8).

The problem dictates that each column can have a **maximum of 3** red squares total.

Since 1 red square is already taken in each column by Row 1, each of the 8 columns can accommodate at most $3 - 1 = 2$ _additional_ red squares in the remaining 7 rows.

The maximum number of additional red squares we can place on the board is:

$8 \text{ columns} \times 2 \text{ additional squares/column} = 16 \text{ additional squares}$.

Total maximum squares on the board $= 8 \text{ (in Row 1)} + 16 \text{ (additional)} = 24$.

Since 24 is greater than the required 20 squares, we have plenty of "capacity" to place the remaining 12 squares (20 - 8 = 12) without violating the column constraint.

Therefore, **yes, it is absolutely possible** for a single row to contain 8 red squares while keeping the column counts at $\le 3$.