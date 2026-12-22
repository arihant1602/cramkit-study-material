**Up:** [[Discrete Mathematics]]

### **Basic One-Line Theories**

**Module 3 (Part 1: Algebraic Structures)**

- **Groups:** A group is a mathematical structure consisting of a set equipped with a binary operation that satisfies four axioms: closure, associativity, identity, and invertibility.
    
- **Lagrange’s Theorem:** For any finite group, the order (number of elements) of any subgroup must exactly divide the total order of the group.
    
- **Homomorphism:** A structure-preserving mapping between two groups that respects the group operation, meaning $f(a * b) = f(a) \cdot f(b)$.
    
- **Properties of Homomorphism:** Group homomorphisms always map the identity element to the identity element, map inverses to inverses, and map subgroups to subgroups.
    
- **Group Codes:** A type of linear block code used in error detection and correction where the set of all valid binary codewords forms a group under modulo-2 addition.
    

**Module 3 (Part 2: Order Theory & Boolean Algebra)**

- **Partially Ordered Relations:** A binary relation over a set that is reflexive (every element relates to itself), antisymmetric (if $aRb$ and $bRa$, then $a=b$), and transitive.
    
- **Hasse Diagram:** A graphical representation of a finite partially ordered set (POSET) that simplifies the graph by removing reflexive loops and transitive edges, drawing elements upward based on order.
    
- **Lattices as POSETS:** A partially ordered set where every pair of elements has a unique supremum (least upper bound, or "join") and a unique infimum (greatest lower bound, or "meet").
    
- **Properties of Lattices:** The join and meet operations in a lattice satisfy the associative, commutative, idempotent, and absorption laws.
    
- **Boolean Algebra:** A specialized mathematical structure that is essentially a distributive and complemented lattice, forming the algebraic foundation for logic gates and digital circuits.
    

---

### **List 1: Group Theory and Group Codes (10 Questions)**

**Question 1 (Group Axioms)**

Show that the set of integers $\mathbb{Z}$ under standard addition forms an abelian group. (10 marks)

**Solution:**

To prove that $(\mathbb{Z}, +)$ is an abelian group, we must verify five properties:

1. **Closure:** Let $a, b \in \mathbb{Z}$. The sum of any two integers is always an integer. Therefore, $a + b \in \mathbb{Z}$. The set is closed under addition.
    
2. **Associativity:** Let $a, b, c \in \mathbb{Z}$. Standard addition of integers is associative. Thus, $(a + b) + c = a + (b + c)$ holds for all integers.
    
3. **Identity Element:** There exists an integer $0 \in \mathbb{Z}$ such that for any $a \in \mathbb{Z}$, $a + 0 = 0 + a = a$. Therefore, $0$ is the identity element.
    
4. **Inverse Element:** For every integer $a \in \mathbb{Z}$, there exists an integer $-a \in \mathbb{Z}$ such that $a + (-a) = (-a) + a = 0$. Every element has an additive inverse.
    
5. **Commutativity (Abelian property):** Let $a, b \in \mathbb{Z}$. Standard addition is commutative, meaning $a + b = b + a$.
    
    _Conclusion:_ Since all five axioms are satisfied, $(\mathbb{Z}, +)$ is an abelian group.
    

**Question 2 (Groups with Matrices)**

Let $G$ be the set of all $2 \times 2$ matrices with real entries such that their determinant is non-zero (i.e., $GL(2, \mathbb{R})$). Prove that $G$ forms a non-abelian group under matrix multiplication. (10 marks)

**Solution:**

Let $A, B, C \in G$. Since they belong to $G$, $\det(A) \neq 0$, $\det(B) \neq 0$, and $\det(C) \neq 0$.

1. **Closure:** We know that $\det(AB) = \det(A)\det(B)$. Since the product of two non-zero real numbers is non-zero, $\det(AB) \neq 0$. Thus, $AB \in G$.
    
2. **Associativity:** Matrix multiplication is universally associative. $(AB)C = A(BC)$ holds for all square matrices.
    
3. **Identity:** The $2 \times 2$ identity matrix is $I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$. $\det(I) = 1 \neq 0$, so $I \in G$. Also, $AI = IA = A$.
    
4. **Inverse:** Since $\det(A) \neq 0$, the inverse matrix $A^{-1}$ exists and is given by $\frac{1}{\det(A)}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$. Since $\det(A^{-1}) = \frac{1}{\det(A)} \neq 0$, $A^{-1} \in G$. Furthermore, $AA^{-1} = A^{-1}A = I$.
    
5. **Non-Abelian check:** Matrix multiplication is generally not commutative. For example, let $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix}$.
    
    $AB = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$, but $BA = \begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}$. Since $AB \neq BA$, the group is non-abelian.
    

**Question 3 (Lagrange's Theorem Application)**

State Lagrange’s Theorem. Using this theorem, prove that any group $G$ of prime order must be a cyclic group. (10 marks)

**Solution:**

**Statement:** Lagrange's Theorem states that if $G$ is a finite group and $H$ is a subgroup of $G$, then the order of $H$ (denoted $|H|$) divides the order of $G$ (denoted $|G|$).

**Proof of Prime Order Cyclic Group:**

1. Let $G$ be a group such that $|G| = p$, where $p$ is a prime number.
    
2. Since a prime number $p > 1$, the group $G$ must contain at least one element other than the identity element. Let $a \in G$ such that $a \neq e$.
    
3. Consider the subgroup generated by $a$, denoted by $H = \langle a \rangle$.
    
4. By Lagrange’s Theorem, the order of the subgroup $|H|$ must divide the order of the group $|G|$.
    
5. Therefore, $|H|$ divides $p$.
    
6. Since $p$ is prime, its only positive divisors are $1$ and $p$. This means $|H|$ can only be $1$ or $p$.
    
7. Since $H$ contains at least the elements $e$ and $a$ (because $a \neq e$), $|H| \ge 2$.
    
8. Therefore, the order of $H$ cannot be $1$. It must be that $|H| = p$.
    
9. Since the subgroup generated by $a$ has the same number of elements as the entire group $G$, it must be that $H = G$.
    
10. Because $G$ is entirely generated by a single element $a$, $G$ is by definition a cyclic group.
    

**Question 4 (Lagrange's Theorem Possibilities)**

Let $G$ be a finite group of order 30. Determine all the possible orders of proper subgroups of $G$. Can $G$ have a subgroup of order 8? Justify your answers using Lagrange's theorem. (10 marks)

**Solution:**

1. **Given:** The order of the group is $|G| = 30$.
    
2. **Lagrange's Theorem:** If $H$ is a subgroup of $G$, then $|H|$ must be a divisor of $|G|$.
    
3. **Find the divisors of 30:** The factors of 30 are $1, 2, 3, 5, 6, 10, 15$, and $30$.
    
4. **Identify proper subgroups:** A proper subgroup is any subgroup other than the trivial subgroup $\{e\}$ (order 1) and the group itself $G$ (order 30).
    
5. **Possible orders:** The possible orders of proper subgroups of $G$ are the proper, non-trivial divisors of 30: **2, 3, 5, 6, 10, and 15**.
    
6. **Can G have a subgroup of order 8?** According to Lagrange's theorem, the order of a subgroup must divide the order of the group. Since $\frac{30}{8} = 3.75$, 8 does not perfectly divide 30.
    
7. **Conclusion:** Therefore, $G$ **cannot** have a subgroup of order 8.
    

**Question 5 (Group Homomorphism)**

Let $G = (\mathbb{R}, +)$ be the group of real numbers under addition, and $G' = (\mathbb{R}^+, \cdot)$ be the group of positive real numbers under multiplication. Define a mapping $\phi: G \to G'$ by $\phi(x) = 2^x$. Prove that $\phi$ is a homomorphism and find its kernel. (10 marks)

**Solution:**

1. **Prove Homomorphism:** For $\phi$ to be a homomorphism, it must preserve the group operations. Specifically, for any $x, y \in G$, we must show that $\phi(x + y) = \phi(x) \cdot \phi(y)$.
    
    - LHS: $\phi(x + y) = 2^{(x+y)}$
        
    - RHS: $\phi(x) \cdot \phi(y) = 2^x \cdot 2^y$
        
    - By the laws of exponents, $2^x \cdot 2^y = 2^{(x+y)}$.
        
    - Since $\phi(x + y) = \phi(x) \cdot \phi(y)$, the mapping $\phi$ is a homomorphism.
        
2. **Find the Kernel:** The kernel of a homomorphism $\phi: G \to G'$, denoted $\ker(\phi)$, is the set of all elements in $G$ that map to the identity element of $G'$.
    
    - The identity element in the codomain $G' = (\mathbb{R}^+, \cdot)$ is $e' = 1$.
        
    - We need to find all $x \in \mathbb{R}$ such that $\phi(x) = 1$.
        
    - $\phi(x) = 2^x = 1$.
        
    - Taking the base-2 logarithm of both sides: $x = \log_2(1) = 0$.
        
    - Therefore, the only element in $G$ that maps to the identity of $G'$ is $0$.
        
    - **Kernel:** $\ker(\phi) = \{0\}$.
        

**Question 6 (Properties of Homomorphism)**

Let $f: G \to H$ be a group homomorphism. Prove two fundamental properties: (a) $f(e_G) = e_H$, where $e_G, e_H$ are the identities of $G$ and $H$, and (b) $f(a^{-1}) = [f(a)]^{-1}$ for all $a \in G$. (10 marks)

**Solution:**

**(a) Prove $f(e_G) = e_H$:**

1. In group $G$, for any element $e_G$, we know $e_G * e_G = e_G$.
    
2. Apply the mapping $f$ to both sides: $f(e_G * e_G) = f(e_G)$.
    
3. Because $f$ is a homomorphism, the left side can be split: $f(e_G) \cdot f(e_G) = f(e_G)$.
    
4. Let $y = f(e_G)$. The equation becomes $y \cdot y = y$.
    
5. In group $H$, multiply both sides by $y^{-1}$: $y^{-1} \cdot (y \cdot y) = y^{-1} \cdot y$.
    
6. By associativity and inverse properties: $(y^{-1} \cdot y) \cdot y = e_H \implies e_H \cdot y = e_H \implies y = e_H$.
    
7. Substituting $y$ back gives $f(e_G) = e_H$.
    

**(b) Prove $f(a^{-1}) = [f(a)]^{-1}$:**

1. In group $G$, for any element $a$, $a * a^{-1} = e_G$.
    
2. Apply the mapping $f$ to both sides: $f(a * a^{-1}) = f(e_G)$.
    
3. Since $f$ is a homomorphism, split the left side: $f(a) \cdot f(a^{-1}) = f(e_G)$.
    
4. From part (a), we know $f(e_G) = e_H$. Thus, $f(a) \cdot f(a^{-1}) = e_H$.
    
5. This equation states that multiplying $f(a)$ by $f(a^{-1})$ yields the identity element in $H$.
    
6. By definition of an inverse in group $H$, $f(a^{-1})$ must be the unique inverse of $f(a)$.
    
7. Therefore, $f(a^{-1}) = [f(a)]^{-1}$.
    

**Question 7 (Group Codes - Encoding)**

Consider a linear block code given by the generator matrix $G = \begin{bmatrix} 1 & 0 & 1 & 1 & 0 \\ 0 & 1 & 0 & 1 & 1 \end{bmatrix}$. The message words are 2 bits long. Find all the valid codewords. Show that the set of all these codewords forms a group under modulo-2 addition. (10 marks)

**Solution:**

1. **Find all codewords:** The message vectors $m$ are of length 2. Since the field is binary, the possible messages are $M = \{00, 01, 10, 11\}$. The codeword $c$ is generated by $c = mG$ (modulo-2 arithmetic).
    
    - $m_1 = [0\ 0] \implies c_1 = [0\ 0] \cdot G = [0\ 0\ 0\ 0\ 0]$
        
    - $m_2 = [0\ 1] \implies c_2 = [0\ 1] \cdot G = [0\ 1\ 0\ 1\ 1]$
        
    - $m_3 = [1\ 0] \implies c_3 = [1\ 0] \cdot G = [1\ 0\ 1\ 1\ 0]$
        
    - $m_4 = [1\ 1] \implies c_4 = [1\ 1] \cdot G = ([1+0]\ [0+1]\ [1+0]\ [1+1]\ [0+1]) \pmod 2 = [1\ 1\ 1\ 0\ 1]$
        
    - The set of codewords is $C = \{00000, 01011, 10110, 11101\}$.
        
2. **Show it forms a group under modulo-2 addition ($\oplus$):**
    
    - **Identity:** $00000 \in C$. Adding $00000$ to any codeword yields the same codeword.
        
    - **Inverse:** In modulo-2, every element is its own inverse (e.g., $10110 \oplus 10110 = 00000$). Every element in $C$ has an inverse.
        
    - **Associativity:** Modulo-2 addition (XOR) is naturally associative.
        
    - **Closure:** We must verify that adding any two codewords gives another codeword in $C$:
        
        $c_2 \oplus c_3 = 01011 \oplus 10110 = 11101 = c_4 \in C$
        
        $c_2 \oplus c_4 = 01011 \oplus 11101 = 10110 = c_3 \in C$
        
        $c_3 \oplus c_4 = 10110 \oplus 11101 = 01011 = c_2 \in C$
        
        Since all properties hold, the set of codewords $C$ forms a group.
        

**Question 8 (Group Codes - Error Correction)**

A parity check matrix for a group code is given by $H = \begin{bmatrix} 1 & 1 & 1 & 0 & 0 \\ 1 & 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 & 1 \end{bmatrix}$. A word $r = \begin{bmatrix} 1 & 1 & 0 & 1 & 1 \end{bmatrix}$ is received. Calculate the syndrome. Did an error occur? If it is a single-bit error, correct the received word. (10 marks)

**Solution:**

1. **Calculate the Syndrome:** The syndrome $S$ is given by $S = H r^T$ (modulo 2).
    
    $r^T = \begin{bmatrix} 1 \\ 1 \\ 0 \\ 1 \\ 1 \end{bmatrix}$
    
    $S = \begin{bmatrix} 1 & 1 & 1 & 0 & 0 \\ 1 & 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 & 1 \end{bmatrix} \begin{bmatrix} 1 \\ 1 \\ 0 \\ 1 \\ 1 \end{bmatrix} \pmod 2$
    
2. **Perform Matrix Multiplication:**
    
    - Row 1: $(1\cdot1) + (1\cdot1) + (1\cdot0) + (0\cdot1) + (0\cdot1) = 1 + 1 + 0 + 0 + 0 = 2 \equiv 0 \pmod 2$
        
    - Row 2: $(1\cdot1) + (0\cdot1) + (0\cdot0) + (1\cdot1) + (0\cdot1) = 1 + 0 + 0 + 1 + 0 = 2 \equiv 0 \pmod 2$
        
    - Row 3: $(0\cdot1) + (1\cdot1) + (0\cdot0) + (0\cdot1) + (1\cdot1) = 0 + 1 + 0 + 0 + 1 = 2 \equiv 0 \pmod 2$
        
        $S = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}$.
        
3. **Interpret the Syndrome:**
    
    - The syndrome is the zero vector.
        
    - In linear block codes, a syndrome of zero implies that $r$ is a valid codeword.
        
4. **Conclusion:** Because the syndrome is 0, the receiver assumes that **no error occurred** during transmission. The corrected word is the same as the received word: $11011$.
    

**Question 9 (Modulo Multiplication Group)**

Let $U(10)$ be the set of positive integers less than 10 that are relatively prime to 10. Find the elements of $U(10)$. Construct the Cayley table for multiplication modulo 10 and show that it forms a group. Find the inverse of each element. (10 marks)

**Solution:**

1. **Find elements of $U(10)$:** Integers $< 10$ that share no common factors with 10 (other than 1).
    
    $U(10) = \{1, 3, 7, 9\}$.
    
2. **Construct Cayley Table (Multiplication mod 10):**
    
    - $3 \cdot 3 = 9 \pmod{10} = 9$
        
    - $3 \cdot 7 = 21 \pmod{10} = 1$
        
    - $3 \cdot 9 = 27 \pmod{10} = 7$
        
    - $7 \cdot 7 = 49 \pmod{10} = 9$
        
    - $7 \cdot 9 = 63 \pmod{10} = 3$
        
    - $9 \cdot 9 = 81 \pmod{10} = 1$
        

|**×10​**|**1**|**3**|**7**|**9**|
|---|---|---|---|---|
|**1**|1|3|7|9|
|**3**|3|9|1|7|
|**7**|7|1|9|3|
|**9**|9|7|3|1|

3. **Verify Group Axioms:**
    
    - **Closure:** All entries in the table belong to $\{1, 3, 7, 9\}$.
        
    - **Associativity:** Modular multiplication is generally associative.
        
    - **Identity:** The row/column for '1' matches the header. So, $e = 1$.
        
    - **Inverses:** Look for '1' in the table body.
        
        - $1 \cdot 1 = 1 \implies 1^{-1} = 1$
            
        - $3 \cdot 7 = 1 \implies 3^{-1} = 7$
            
        - $7 \cdot 3 = 1 \implies 7^{-1} = 3$
            
        - $9 \cdot 9 = 1 \implies 9^{-1} = 9$
            
            Every element has an inverse. Thus, it is a group.
            

**Question 10 (Isomorphism)**

Let $G = (\mathbb{Z}_4, +_4)$, the group of integers modulo 4 under addition, and $G' = (U(5), \cdot_5)$, the group of units modulo 5 under multiplication. Given $U(5) = \{1, 2, 3, 4\}$, prove that $G$ and $G'$ are isomorphic by finding a valid bijective homomorphism between them. (10 marks)

**Solution:**

1. **Analyze Group $G = \{0, 1, 2, 3\}$:**
    
    The identity is $0$. It is generated by $1$ since $1^1=1, 1^2=1+1=2, 1^3=3, 1^4=0$. Thus, $G = \langle 1 \rangle$, a cyclic group of order 4.
    
2. **Analyze Group $G' = \{1, 2, 3, 4\}$:**
    
    The identity is $1$. Let's test if it is cyclic by finding a generator.
    
    Powers of 2 mod 5: $2^1 = 2$, $2^2 = 4$, $2^3 = 8 \equiv 3 \pmod 5$, $2^4 = 16 \equiv 1 \pmod 5$.
    
    Since the powers of 2 generate all elements of $G'$, $G' = \langle 2 \rangle$, a cyclic group of order 4.
    
3. **Define the Isomorphism:**
    
    Two cyclic groups of the same order are always isomorphic. We map the generator of $G$ to the generator of $G'$.
    
    Let $f: \mathbb{Z}_4 \to U(5)$ be defined by mapping the generator $1 \to 2$.
    
    The general formula is $f(x) = 2^x \pmod 5$.
    
    - $f(0) = 2^0 = 1$
        
    - $f(1) = 2^1 = 2$
        
    - $f(2) = 2^2 = 4$
        
    - $f(3) = 2^3 = 3$
        
4. **Verify Bijective:** The mapping $\{0 \to 1, 1 \to 2, 2 \to 4, 3 \to 3\}$ maps 4 distinct elements to 4 distinct elements. It is one-to-one and onto.
    
5. **Verify Homomorphism:** We must check $f(x +_4 y) = f(x) \cdot_5 f(y)$.
    
    By exponent rules, $f(x +_4 y) = 2^{(x+y \pmod 4)} \pmod 5$.
    
    Because $2^4 \equiv 1 \pmod 5$, the exponent wraps around exactly like modulo 4 arithmetic.
    
    Therefore, $2^{(x+y \pmod 4)} \equiv 2^x \cdot 2^y \pmod 5 = f(x) \cdot_5 f(y)$.
    
    Since $f$ is a bijective homomorphism, the groups are isomorphic.
    

---

### **List 2: POSETS, Lattices, and Boolean Algebra (10 Questions)**

**Question 11 (POSET Verification)**

Let $A = \{1, 2, 3, 4, 6, 12\}$. Let $R$ be a relation on $A$ defined by $aRb$ if and only if $a$ divides $b$ (denoted $a|b$). Prove that $(A, R)$ is a partially ordered set (POSET). (10 marks)

**Solution:**

To prove $R$ is a partial order, we must show it is reflexive, antisymmetric, and transitive.

1. **Reflexive:** For any $a \in A$, does $a|a$? Yes, because $a = a \cdot 1$. Thus, $aRa$ for all $a \in A$. The relation is reflexive.
    
2. **Antisymmetric:** Let $a, b \in A$. Assume $aRb$ and $bRa$. This means $a|b$ and $b|a$.
    
    If $a|b$, then $b = a \cdot k_1$ for some integer $k_1$.
    
    If $b|a$, then $a = b \cdot k_2$ for some integer $k_2$.
    
    Substituting $a$: $b = (b \cdot k_2) \cdot k_1 \implies b = b(k_1k_2) \implies k_1k_2 = 1$.
    
    Since $A$ contains only positive integers, $k_1 = k_2 = 1$. Therefore, $a = b$. The relation is antisymmetric.
    
3. **Transitive:** Let $a, b, c \in A$. Assume $aRb$ and $bRc$. This means $a|b$ and $b|c$.
    
    Then $b = a \cdot k_1$ and $c = b \cdot k_2$.
    
    Substitute $b$ into the second equation: $c = (a \cdot k_1) \cdot k_2 = a \cdot (k_1k_2)$.
    
    Since $(k_1k_2)$ is an integer, $a|c$. Thus, $aRc$. The relation is transitive.
    
    _Conclusion:_ Since the relation "divides" is reflexive, antisymmetric, and transitive, $(A, R)$ is a POSET.
    

**Question 12 (Hasse Diagram & Extremes)**

Let $S = \{a, b, c\}$ and let $P(S)$ be its power set. Consider the POSET $(P(S), \subseteq)$, where $\subseteq$ is the subset relation.

(i) Write down all elements of $P(S)$.

(ii) Draw the Hasse diagram for this POSET.

(iii) Identify the maximal, minimal, greatest, and least elements. (10 marks)

**Solution:**

(i) The power set $P(S)$ contains $2^3 = 8$ elements:

$P(S) = \{\emptyset, \{a\}, \{b\}, \{c\}, \{a,b\}, \{a,c\}, \{b,c\}, \{a,b,c\}\}$.

(ii) **Hasse Diagram Construction:**

- Level 0 (Bottom): $\emptyset$ (subset of everything)
    
- Level 1: $\{a\}, \{b\}, \{c\}$ (lines drawn from $\emptyset$ up to each of these)
    
- Level 2: $\{a,b\}, \{a,c\}, \{b,c\}$.
    
    - Draw lines from $\{a\}$ to $\{a,b\}$ and $\{a,c\}$.
        
    - Draw lines from $\{b\}$ to $\{a,b\}$ and $\{b,c\}$.
        
    - Draw lines from $\{c\}$ to $\{a,c\}$ and $\{b,c\}$.
        
- Level 3 (Top): $\{a,b,c\}$ (lines drawn from all 2-element sets up to here).
    
    _(Visualized: A cube balanced on one corner)._
    
    (iii) **Extremes:**
    
- **Maximal elements** (no element is strictly greater): $\{a,b,c\}$.
    
- **Minimal elements** (no element is strictly less): $\emptyset$.
    
- **Greatest element** (is greater than or equal to ALL elements): $\{a,b,c\}$.
    
- **Least element** (is less than or equal to ALL elements): $\emptyset$.
    

**Question 13 (Lattice Verification)**

Let $D_{30} = \{1, 2, 3, 5, 6, 10, 15, 30\}$ be the set of divisors of 30. Define the relation $R$ as "divisibility". Determine if the POSET $(D_{30}, |)$ is a lattice. Justify your answer. (10 marks)

**Solution:**

1. **Definition of a Lattice:** A POSET is a lattice if every pair of elements $a, b$ has a unique supremum (Least Upper Bound - LUB) and a unique infimum (Greatest Lower Bound - GLB).
    
2. **Define Join and Meet:** In a POSET defined by divisibility, for any two numbers $a$ and $b$:
    
    - The supremum or "Join" ($a \lor b$) is the Least Common Multiple (LCM) of $a$ and $b$.
        
    - The infimum or "Meet" ($a \land b$) is the Greatest Common Divisor (GCD) of $a$ and $b$.
        
3. **Check Closure:** We must ensure that for any $a, b \in D_{30}$, both $\text{LCM}(a,b) \in D_{30}$ and $\text{GCD}(a,b) \in D_{30}$.
    
    - Since $a$ and $b$ are divisors of 30, they divide 30. Therefore, their least common multiple must also divide 30. Thus, $\text{LCM}(a,b)$ is a divisor of 30, so $\text{LCM}(a,b) \in D_{30}$.
        
    - Similarly, any divisor of $a$ and $b$ must be a divisor of 30. Thus, $\text{GCD}(a,b) \in D_{30}$.
        
4. **Example Checks:**
    
    - $2 \lor 3 = \text{LCM}(2,3) = 6 \in D_{30}$.
        
    - $6 \land 10 = \text{GCD}(6,10) = 2 \in D_{30}$.
        
    - $15 \lor 10 = \text{LCM}(15,10) = 30 \in D_{30}$.
        
5. **Conclusion:** Because every pair of elements has a unique LUB (their LCM) and a unique GLB (their GCD) that belong to the set, the POSET $(D_{30}, |)$ is a lattice.
    

**Question 14 (Properties of Lattices - Proof)**

In any lattice $(L, \le)$ with meet ($\land$) and join ($\lor$) operations, prove the Absorption Laws:

(i) $a \lor (a \land b) = a$

(ii) $a \land (a \lor b) = a$

(10 marks)

**Solution:**

By definition in a lattice, $x \land y$ is the GLB of $x,y$, meaning $x \land y \le x$ and $x \land y \le y$. $x \lor y$ is the LUB of $x,y$, meaning $x \le x \lor y$ and $y \le x \lor y$. Also, $x \le y \iff x \lor y = y \iff x \land y = x$.

**(i) Prove $a \lor (a \land b) = a$:**

1. Let $x = a \land b$. By definition of GLB, $x \le a$.
    
2. We want to find $a \lor x$, which is $a \lor (a \land b)$.
    
3. Since $x \le a$, the least upper bound of $a$ and $x$ is just $a$ itself.
    
4. Therefore, $a \lor x = a$.
    
5. Substituting $x$ back: $a \lor (a \land b) = a$.
    

**(ii) Prove $a \land (a \lor b) = a$:**

1. Let $y = a \lor b$. By definition of LUB, $a \le y$.
    
2. We want to find $a \land y$, which is $a \land (a \lor b)$.
    
3. Since $a \le y$, the greatest lower bound of $a$ and $y$ is just $a$ itself.
    
4. Therefore, $a \land y = a$.
    
5. Substituting $y$ back: $a \land (a \lor b) = a$.
    

**Question 15 (Distributive Lattices)**

Define a distributive lattice. Prove that the lattice consisting of the power set $(P(S), \subseteq)$ is a distributive lattice. (10 marks)

**Solution:**

1. **Definition:** A lattice $(L, \le, \lor, \land)$ is distributive if for all $a, b, c \in L$, the operations distribute over each other:
    
    $a \land (b \lor c) = (a \land b) \lor (a \land c)$
    
    $a \lor (b \land c) = (a \lor b) \land (a \lor c)$
    
2. **Mapping the Power Set Lattice:**
    
    In the lattice $(P(S), \subseteq)$:
    
    - The join operation $A \lor B$ is set union $A \cup B$.
        
    - The meet operation $A \land B$ is set intersection $A \cap B$.
        
3. **Proof of Distributivity:** We must show that set intersection distributes over set union. For any sets $A, B, C \in P(S)$, we need to prove:
    
    $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$
    
    - _Let $x \in A \cap (B \cup C)$._
        
        This implies $x \in A$ AND $x \in (B \cup C)$.
        
        This means $x \in A$ AND ($x \in B$ OR $x \in C$).
        
        This is logically equivalent to: ($x \in A$ AND $x \in B$) OR ($x \in A$ AND $x \in C$).
        
        Therefore, $x \in (A \cap B) \cup (A \cap C)$. This proves the left side is a subset of the right.
        
    - _Let $x \in (A \cap B) \cup (A \cap C)$._
        
        This implies $x \in (A \cap B)$ OR $x \in (A \cap C)$.
        
        So, ($x \in A$ AND $x \in B$) OR ($x \in A$ AND $x \in C$).
        
        Since $x \in A$ is true in both cases, $x \in A$ AND ($x \in B$ OR $x \in C$).
        
        Therefore, $x \in A \cap (B \cup C)$. This proves the right side is a subset of the left.
        
4. **Conclusion:** Since both subsets contain each other, they are equal. The lattice of sets under union and intersection naturally follows distributive logic laws, making $(P(S), \subseteq)$ a distributive lattice.
    

**Question 16 (Complemented Lattices)**

Define a bounded lattice and a complemented lattice. Show that the lattice $D_{20} = \{1, 2, 4, 5, 10, 20\}$ under divisibility is bounded but NOT a complemented lattice. (10 marks)

**Solution:**

1. **Definitions:**
    
    - _Bounded Lattice:_ A lattice that has a global maximum (greatest element, usually denoted $1$ or $I$) and a global minimum (least element, usually denoted $0$ or $O$).
        
    - _Complemented Lattice:_ A bounded lattice in which every element $a$ has at least one complement $a'$, such that $a \lor a' = I$ and $a \land a' = O$.
        
2. **Check Bounds for $D_{20}$:**
    
    The operation $\lor$ is LCM and $\land$ is GCD.
    
    - The least element $O = 1$, because $\text{GCD}(a, 1) = 1$ and $\text{LCM}(a, 1) = a$ for all $a \in D_{20}$.
        
    - The greatest element $I = 20$, because $\text{LCM}(a, 20) = 20$ and $\text{GCD}(a, 20) = a$ for all $a \in D_{20}$.
        
        Since it has $O=1$ and $I=20$, $D_{20}$ is **bounded**.
        
3. **Check Complements:**
    
    We must find an element that lacks a complement. Let's test the element $a = 2$.
    
    We need to find an element $c \in D_{20}$ such that:
    
    $2 \lor c = \text{LCM}(2, c) = 20$ AND $2 \land c = \text{GCD}(2, c) = 1$.
    
    - Let's test candidates for $c$ where $\text{LCM}(2, c) = 20$:
        
        The possible values for $c$ are $10$ and $20$.
        
        - If $c = 10$, $\text{GCD}(2, 10) = 2$. (Fails, we need GCD to be 1).
            
        - If $c = 20$, $\text{GCD}(2, 20) = 2$. (Fails).
            
    - Since no element in $D_{20}$ satisfies both conditions simultaneously for the element 2, the element 2 has no complement.
        
4. **Conclusion:** Because at least one element (2) lacks a complement, $D_{20}$ is **not a complemented lattice**.
    

**Question 17 (Boolean Algebra Simplification)**

Simplify the following Boolean expression using the laws of Boolean algebra. State the law used at each step.

$Y = (A + B)(A + \overline{B})(\overline{A} + B)$ (10 marks)

**Solution:**

1. **Start:** $Y = [(A + B)(A + \overline{B})] (\overline{A} + B)$
    
2. **Apply Distributive Law** to the first two brackets. The law states $(X+Y)(X+Z) = X + YZ$. Here $X=A, Y=B, Z=\overline{B}$:
    
    $[(A + B)(A + \overline{B})] = A + B\overline{B}$
    
3. **Apply Complement Law:** $B\overline{B} = 0$.
    
    $A + 0$
    
4. **Apply Identity Law:** $A + 0 = A$.
    
    So the expression reduces to: $Y = A(\overline{A} + B)$
    
5. **Apply Distributive Law** (multiplying $A$ into the bracket):
    
    $Y = A\overline{A} + AB$
    
6. **Apply Complement Law:** $A\overline{A} = 0$.
    
    $Y = 0 + AB$
    
7. **Apply Identity Law:** $0 + AB = AB$.
    
8. **Final Answer:** $Y = AB$.
    

**Question 18 (Boolean Algebra - DNF)**

Express the Boolean function $f(x, y, z) = xy + xz + yz$ in the Disjunctive Normal Form (sum of minterms). (10 marks)

**Solution:**

To find the DNF, every term in the sum must contain all three variables ($x, y, z$) or their complements. We use the identity $a + \overline{a} = 1$ to expand missing variables.

1. **First term: $xy$**
    
    Missing $z$. Multiply by $(z + \overline{z})$:
    
    $xy = xy(z + \overline{z}) = xyz + xy\overline{z}$
    
2. **Second term: $xz$**
    
    Missing $y$. Multiply by $(y + \overline{y})$:
    
    $xz = xz(y + \overline{y}) = xyz + x\overline{y}z$
    
3. **Third term: $yz$**
    
    Missing $x$. Multiply by $(x + \overline{x})$:
    
    $yz = yz(x + \overline{x}) = xyz + \overline{x}yz$
    
4. **Combine all expanded terms:**
    
    $f(x, y, z) = (xyz + xy\overline{z}) + (xyz + x\overline{y}z) + (xyz + \overline{x}yz)$
    
5. **Apply Idempotent Law** ($A + A = A$) to remove duplicate terms. The term $xyz$ appears three times.
    
    $f(x, y, z) = xyz + xy\overline{z} + x\overline{y}z + \overline{x}yz$
    
6. **Final Answer:** This is the Disjunctive Normal Form (sum of minterms).
    
    Minterms: $m_7 + m_6 + m_5 + m_3 = \Sigma(3, 5, 6, 7)$.
    

**Question 19 (POSET Bounds)**

Let $A = \{1, 2, 3, 4, 5, 6, 7, 8\}$ and let the relation $R$ be divisibility ($a|b$). Consider the subset $B = \{2, 3\}$.

(i) Find all upper bounds of $B$.

(ii) Find the Least Upper Bound (LUB) of $B$.

(iii) Find the Greatest Lower Bound (GLB) of $B$. (10 marks)

**Solution:**

1. **Definition of Upper Bound:** An element $u \in A$ is an upper bound of $B$ if for every $x \in B$, $x R u$. In this case, 2 must divide $u$ AND 3 must divide $u$. This means $u$ must be a common multiple of 2 and 3 that exists within the set $A$.
    
2. **Find Upper Bounds:**
    
    - Does 2 and 3 divide 4? No (3 does not).
        
    - Does 2 and 3 divide 5? No.
        
    - Does 2 and 3 divide 6? Yes. $2|6$ and $3|6$.
        
    - Does 2 and 3 divide 7? No.
        
    - Does 2 and 3 divide 8? No (3 does not).
        
    - **Upper bounds of B:** $\{6\}$.
        
3. **Find LUB (Least Upper Bound):** The LUB is the smallest element among the upper bounds. Since $\{6\}$ is the only upper bound, it is naturally the least upper bound.
    
    - **LUB:** $6$.
        
4. **Find Lower Bounds:** An element $l \in A$ is a lower bound if $l R x$ for all $x \in B$. Here, $l$ must divide 2 AND $l$ must divide 3.
    
    - The only integer that divides both 2 and 3 is 1. Since $1 \in A$, 1 is a lower bound.
        
    - **Lower bounds of B:** $\{1\}$.
        
5. **Find GLB (Greatest Lower Bound):** The GLB is the greatest element among the lower bounds. Since 1 is the only lower bound, it is the GLB.
    
    - **GLB:** $1$.
        

**Question 20 (Uniqueness of Complement in Boolean Algebra)**

In a Boolean algebra, prove that the complement of any element is unique. (10 marks)

**Solution:**

Let $B$ be a Boolean algebra. By definition, an element $a'$ is the complement of $a$ if it satisfies two conditions:

(1) $a + a' = 1$

(2) $a \cdot a' = 0$

**Proof by Contradiction:**

1. Assume that an element $a \in B$ has two distinct complements, say $b$ and $c$.
    
2. Since $b$ is a complement of $a$, we have:
    
    $a + b = 1$
    
    $a \cdot b = 0$
    
3. Since $c$ is a complement of $a$, we have:
    
    $a + c = 1$
    
    $a \cdot c = 0$
    
4. Now, let's start with the element $b$. By the identity law:
    
    $b = b \cdot 1$
    
5. Substitute $1$ with $(a + c)$ from the properties of $c$:
    
    $b = b \cdot (a + c)$
    
6. Apply the distributive law:
    
    $b = (b \cdot a) + (b \cdot c)$
    
7. Since multiplication is commutative, $b \cdot a = a \cdot b = 0$:
    
    $b = 0 + (b \cdot c)$
    
8. By the identity law:
    
    $b = b \cdot c$
    
9. Now, let's start with the element $c$. By the identity law:
    
    $c = c \cdot 1$
    
10. Substitute $1$ with $(a + b)$ from the properties of $b$:
    
    $c = c \cdot (a + b)$
    
11. Apply the distributive law:
    
    $c = (c \cdot a) + (c \cdot b)$
    
12. Since $c \cdot a = a \cdot c = 0$:
    
    $c = 0 + (c \cdot b)$
    
13. By the identity law and commutativity:
    
    $c = b \cdot c$
    
14. Comparing the results from step 8 ($b = b \cdot c$) and step 13 ($c = b \cdot c$), we conclude:
    
    $b = c$
    
15. This contradicts our initial assumption that $b$ and $c$ are distinct. Therefore, a Boolean algebra element can only have exactly one unique complement.