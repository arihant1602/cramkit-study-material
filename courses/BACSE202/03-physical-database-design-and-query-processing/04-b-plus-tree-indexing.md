---
title: "B+ Tree Indexing"
summary: "B-Tree vs. B+-Tree structure and fan-out, exact order and node-capacity equations, search/insert/delete rules (copy-up vs. push-up), complete m=4 insertion and deletion traces, and byte-level order and height derivations."
---

# B+ Tree Indexing

The **B+ Tree** is the universal workhorse index inside PostgreSQL, MySQL InnoDB, Oracle, SQL Server, SQLite, and file systems like NTFS and XFS.

It upgrades a plain **B-Tree** with two simple breakthroughs: **(1) strip data pointers out of internal nodes** (maximizing fan-out so millions of rows fit in 3–4 levels!) and **(2) link all leaf nodes horizontally** (making range scans blindingly fast!).

---

## 1. B-Tree vs. B+ Tree: Side-by-Side Comparison

| Feature | B-Tree | B+ Tree |
| :--- | :--- | :--- |
| **Where Data / Record Pointers Live** | Both **internal** AND **leaf** nodes | **Leaf nodes ONLY** |
| **Role of Internal Nodes** | Hold keys + child ptrs + **record ptrs** | Pure routing roadmap (**keys + child ptrs only**) |
| **Duplicate Keys?** | No (each key appears once) | Yes (internal routing keys are duplicated in leaves) |
| **Leaf Linking** | Not linked | **Singly or doubly linked list** across leaves |
| **Fan-Out ($p$)** | **Lower** (record ptrs consume bytes) | **Higher** (shallower tree, fewer disk I/Os!) |
| **Point Search Cost** | Variable (lucky early hit at root) | Consistent (**always** reaches leaf: $h$ I/Os) |
| **Range Queries (`BETWEEN`)** | Slow (repeated tree re-traversal) | **Very fast** (descend once + scan linked leaves) |
| **Deletion Complexity** | Harder (deleting internal key needs predecessor swap) | Simpler (all actual deletes happen at **leaves only**) |

### Clustered vs. Non-Clustered B+ Trees

- **Clustered (Index-Organized, e.g., MySQL InnoDB PK):** Leaf nodes store the **entire actual data row**. Only **1** clustered B+ tree per table.
- **Non-Clustered (Secondary):** Leaf nodes store **`(SearchKey, RecordPtr or PK)`**. A table can have **many** secondary B+ trees; requires an extra lookup hop unless it is a **covering index** (all requested columns sit in the index).

---

## 2. Formal Node Structure, Order ($p$ / $m$), and Capacity Equations

### 2.1 Node-Size Equations from Disk Block Bytes

Given block size **$B$**, search key size **$V$**, block pointer size **$P$**, and record/data pointer size **$P_r$**:

- **Internal Node Order ($p$):** Holds $p$ block pointers and $p - 1$ search keys:

$$p \cdot P + (p - 1) \cdot V \le B \implies p = \left\lfloor \frac{B + V}{P + V} \right\rfloor$$

- **Leaf Node Capacity ($p_{\text{leaf}}$):** Holds $p_{\text{leaf}}$ `(Key, RecordPtr)` pairs plus **1** `NextLeaf` block pointer:

$$p_{\text{leaf}} \cdot (V + P_r) + P \le B \implies p_{\text{leaf}} = \left\lfloor \frac{B - P}{V + P_r} \right\rfloor$$

*(If doubly linked leaves have both `PrevLeaf` and `NextLeaf` pointers, subtract $2P$ instead of $P$.)*

### 2.2 Occupancy Rules for a B+ Tree of Order $m$

| Node Type | Max Child Pointers | Min Child Pointers | Max Keys | Min Keys |
| :--- | :--- | :--- | :--- | :--- |
| **Root (if leaf)** | $0$ | $0$ | $m - 1$ | $1$ *(0 if empty tree)* |
| **Root (if internal)** | $m$ | **$2$** | $m - 1$ | **$1$** |
| **Internal (non-root)** | $m$ | $\lceil m / 2 \rceil$ | $m - 1$ | $\lceil m / 2 \rceil - 1$ |
| **Leaf (non-root)** | $1$ *(`NextLeaf`)* | $1$ | $m - 1$ | $\lceil m / 2 \rceil - 1$ *(see note!)* |

> [!NOTE]
> **Textbook Leaf-Minimum Convention:** For **even $m = 4$**, $\lceil m/2 \rceil - 1 = 1$ (used in standard VIT lecture slides and the trace below), whereas some editions of Elmasri & Navathe / Silberschatz–Korth use $\lceil (m - 1)/2 \rceil$ or $\lceil p_{\text{leaf}}/2 \rceil$ (`= 2` for 3-key leaves). Always state your exact minimum-key rule at the top of an exam trace!

### Routing Convention (Search Key $K$)

Inside any internal node with sorted keys $K_1 < K_2 < \dots < K_q$ and pointers $P_0, P_1, \dots, P_q$:
- **$K < K_1$** → follow $P_0$ (leftmost)
- **$K_i \le K < K_{i+1}$** → follow $P_i$
- **$K \ge K_q$** → follow $P_q$ (rightmost)

*(Notice the half-open interval convention: keys **equal** to a separator go **RIGHT**!)*

---

## 3. Core Algorithms: Search, Range, Insert, Delete

### 3.1 Point Search & Range Query

- **Point Search ($K$):** Start at root → apply routing rule down to a leaf → binary-search inside the leaf. Cost: **$O(\log_m N)$** (= exact height $h$ block reads).
- **Range Query (`[L, U]`):** Point-search for lower bound $L$ → follow **`NextLeaf`** horizontal pointers rightwards until a key exceeds $U$. Cost: **$O(\log_m N + K_{\text{blocks}})$**.

### 3.2 Insertion (**COPY-UP** vs. **PUSH-UP**!)

1. Search down to the target **leaf** and insert $K$ in sorted order.
2. If leaf has $\le m - 1$ keys → **Done!**
3. **Leaf Overflow ($m$ keys):**
   - Split leaf into **Left** ($\lceil m/2 \rceil$ keys) and **Right** (remaining keys).
   - **COPY UP** the **smallest key of the Right leaf** into the parent! *(It **STAYS** in the Right leaf so zero data pointers are lost!)*
4. **Internal Node Overflow ($m$ keys, $m + 1$ pointers):**
   - Split internal node around its middle key $k_{\text{mid}}$.
   - **PUSH UP** $k_{\text{mid}}$ into the parent! *(It is **REMOVED** from the split internal children — NOT duplicated!)*
5. If the **root** splits, create a new root holding just that 1 pushed/copied key (**tree height grows by +1!**).

### 3.3 Deletion (Borrow, Merge, Collapse Root)

1. Search down to the target **leaf** and delete $K$.
2. If leaf still has $\ge$ minimum keys → **Done!** *(An old internal routing copy of $K$ may even stay if it still cleanly separates left $<$ key $\le$ right!)*
3. **Leaf Underflow:**
   - **Try Borrow (Redistribute):** If an adjacent sibling under the **same parent** has spare keys ($>$ min), move one key across and **update the parent separator** to match the new right leaf's smallest key!
   - **Else Merge:** Combine the leaf + sibling into one leaf, adjust `NextLeaf`, and **remove the separator** from the parent.
4. **Cascading Internal Underflow:**
   - **Try Borrow (Rotate through parent):** Pull the parent separator **down** into the underflowing node, push the sibling's edge key **up** to the parent, and shift the sibling's edge child pointer across.
   - **Else Merge:** Combine both siblings **plus** the pulled-down parent separator into one internal node, and delete the separator from the grandparent.
5. If the **root** ends up with `0` keys and `1` child, delete the root and promote that single child (**tree height shrinks by −1!**).

---

## 4. Complete Worked Trace: Order $m = 4$ (Verified!)

**Rules (`m = 4`):** Max keys = `3`, Max ptrs = `4`, Min non-root keys = **`1`**, Min non-root internal ptrs = **`2`**. Leaf overflow (`4` keys) splits `2 + 2`, **copying up** the 3rd key (`k₃`). Internal overflow (`4` keys) splits `2 + 1`, **pushing up** `k₃`.

### Part A — Insert: `10, 27, 29, 17, 25, 21, 15, 31, 13, 51, 20, 24`

1. **Insert `10, 27, 29`:** Root leaf fills: `[10, 27, 29]`.

2. **Insert `17` (Leaf Overflow → Copy-Up `27`):**
   - Sorted `[10, 17, 27, 29]` splits → `[10, 17]` and `[27, 29]`. **Copy up `27`:**

```text
      [ 27 ]
     /      \
[10, 17] -> [27, 29]
```

3. **Insert `25`, `21` (Leaf Overflow → Copy-Up `21`):**
   - `25` joins `[10, 17]`; `21` overflows `[10, 17, 21, 25]` → `[10, 17]` & `[21, 25]`. **Copy up `21`:**

```text
       [ 21 | 27 ]
      /     |     \
[10, 17] -> [21, 25] -> [27, 29]
```

4. **Insert `15`, `31`:** Both fit directly:
   - Leaves: `[10, 15, 17] -> [21, 25] -> [27, 29, 31]`.

5. **Insert `13` (Leaf Overflow → Copy-Up `15`):**
   - `[10, 13, 15, 17]` → `[10, 13]` & `[15, 17]`. **Copy up `15`:**

```text
        [ 15 | 21 | 27 ]
       /    |     |     \
[10, 13] -> [15, 17] -> [21, 25] -> [27, 29, 31]
```

6. **Insert `51` (Leaf Copy-Up `31` + Internal Root Push-Up `27`!):**
   - Leaf `[27, 29, 31, 51]` → `[27, 29]` & `[31, 51]`. **Copy up `31`** to root.
   - Root overflows `[15, 21, 27, 31]` → Left internal `[15, 21]`, Right internal `[31]`, **PUSH UP `27`** (removed from children!):

```text
                [ 27 ]
               /      \
        [ 15 | 21 ]   [ 31 ]
        /    |    \    /    \
[10, 13] -> [15, 17] -> [21, 25] -> [27, 29] -> [31, 51]
```

7. **Insert `20`, `24` (Final Tree — Height = 3 levels, 12 keys):**

```text
                   [ 27 ]
                  /      \
           [ 15 | 21 ]   [ 31 ]
           /    |    \    /    \
[10, 13] -> [15, 17, 20] -> [21, 24, 25] -> [27, 29] -> [31, 51]
```

### Part B — Delete: `21, 27, 29, 31`

1. **Delete `21` (No underflow):**
   - `[21, 24, 25]` → `[24, 25]` (`2 >= 1` min). Internal separator `21` stays valid (`20 < 21 <= 24`)!

2. **Delete `27` (No underflow):**
   - `[27, 29]` → `[29]` (`1 >= 1` min). Root separator `27` stays valid (`25 < 27 <= 29`)!

3. **Delete `29` (Leaf Underflow → Borrow from Right Sibling):**
   - `[29]` becomes empty (`0 < 1`). Right sibling `[31, 51]` lends **`31`** → left leaf `[31]`, right leaf `[51]`.
   - Parent separator updates **`31 → 51`**:

```text
                   [ 27 ]
                  /      \
           [ 15 | 21 ]   [ 51 ]
           /    |    \    /    \
[10, 13] -> [15, 17, 20] -> [24, 25] -> [31] -> [51]
```

4. **Delete `31` (Leaf Merge + Cascading Internal Rotation!):**
   - `[31]` becomes empty; sibling `[51]` has only `1` key (cannot lend).
   - **Merge leaves** into single leaf `[51]`; remove separator `51` from right internal parent → parent now has **0 keys, 1 child** (`[51]`, underflow!).
   - **Internal Borrow (Rotate through root `27`):** Left internal sibling `[15, 21]` has spare key `21`:
     - Move root `27` **down** into right internal node → `[27]`.
     - Move `21` **up** to become new root → `[21]`.
     - Transfer `[15, 21]`'s rightmost child `[24, 25]` to become left child of `[27]`!

```text
                [ 21 ]
               /      \
          [ 15 ]      [ 27 ]
         /      \    /      \
[10, 13] -> [15, 17, 20] -> [24, 25] -> [51]
```

- *Final invariant check:* Keys sorted (`[10,13,15,17,20,24,25,51]`), all leaves at same depth, `10,13 < 15 <= 15,17,20 < 21 <= 24,25 < 27 <= 51` — **100% valid!**

---

## 5. Worked Byte-Size Order & Height Numerical (Verified in Python!)

**Given:** $N = 10,000,000$ records, $B = 4,096$ B, search key $V = 16$ B, block ptr $P = 8$ B, record ptr $P_r = 8$ B.

- **Internal node order $p$:**
  - $8p + 16(p - 1) \le 4096 \implies 24p \le 4112 \implies p = \lfloor 4112 / 24 \rfloor = \mathbf{171}$
  - Max keys $= 170$; min non-root ptrs $= \lceil 171 / 2 \rceil = \mathbf{86}$.

- **Secondary leaf capacity $p_{\text{leaf}}$:**
  - $p_{\text{leaf}} = \lfloor (4096 - 8) / (16 + 8) \rfloor = \lfloor 4088 / 24 \rfloor = \mathbf{170}$ entries/leaf.
  - Full-leaf count $= \lceil 10,000,000 / 170 \rceil = \mathbf{58,824}$ leaves.

- **Height analysis (counting ALL levels including leaves):**
  - **Full (171 fan-out):** 3 levels hold max $171^2 = 29,241$ leaves ($< 58,824$); **4 levels** hold max $171^3 = 5,000,211$ leaves → **4 levels** (3 internal + 1 leaf)!
  - **Typical ~69% fill (`fan-out ≈ 118`, `~117` entries/leaf):** `~85,471` leaves; 4 levels hold $118^3 = 1,643,032$ leaves → **4 levels** (`3` I/Os with root pinned in RAM!).
  - **Strict worst-case 50% fill (`root = 2 ptrs`, internal `= 86`, leaf `= 85`):** `117,648` leaves; 4 levels guarantee only $2 \times 86^2 = 14,792$ leaves, while **5 levels** guarantee $2 \times 86^3 = 1,272,112$ leaves → **max 5 levels**!

---

## 6. Common Mistakes & Misconceptions

- **Mistake 1: Pushing up (removing) a key on a *leaf* split, or copying up on an *internal* split.**
  - *Memory hook:* **Leaf = COPY up** (data stays in leaf!). **Internal = PUSH up** (routing key moves out!).

- **Mistake 2: Forgetting to update the parent separator after borrowing at a leaf.**
  - *Fix:* Whenever a leaf's *first* key changes during borrow/merge, update its ancestor separator immediately!

- **Mistake 3: Forgetting the `NextLeaf` pointer bytes inside leaf capacity.**
  - *Fix:* Always compute $\lfloor (B - P) / (V + P_r) \rfloor$ for leaves, vs. $\lfloor (B + V) / (P + V) \rfloor$ for internal nodes.

- **Mistake 4: Calling an internal routing key "corrupt" just because it was deleted from the leaf.**
  - *Fix:* Internal keys are purely **guideposts** — as long as left $<$ key $\le$ right holds, the separator remains completely legal!

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] **B-Tree vs. B+ Tree** table (data ptrs, fan-out, linked leaves, range scans, deletion)
- [ ] Formulas: $p = \lfloor (B + V) / (P + V) \rfloor$ and $p_{\text{leaf}} = \lfloor (B - P) / (V + P_r) \rfloor$
- [ ] Insert rule: **Leaf COPY-UP** vs. **Internal PUSH-UP**
- [ ] Delete rule: Borrow (update separator) vs. Merge (cascade up) vs. Collapse root
- [ ] Complexity: Search/Insert/Delete **$O(\log_m N)$**; Range **$O(\log_m N + K)$**; ~67–69% average space fill

### Likely Exam Questions & Crisp Answers

1. **Why do relational DBMSs overwhelmingly prefer B+ Trees over B-Trees?**
   - Internal nodes omit record pointers, yielding much **higher fan-out** (shorter height = fewer disk I/Os), and **linked leaf nodes** execute sequential range scans without re-traversing the tree.

2. **Explain the difference between splitting a leaf node and splitting an internal node during B+ Tree insertion.**
   - *Leaf split:* The smallest key of the right leaf is **copied up** to the parent (remains in the right leaf so no record pointer is lost).
   - *Internal split:* The middle key is **pushed up** to the parent (removed from both child internal nodes).

3. **Distinguish between a Clustered and Non-Clustered B+ Tree index.**
   - *Clustered:* Leaves hold the full data rows and dictate table order (max 1 per table).
   - *Non-clustered:* Leaves hold `(Key, Pointer/PK)` references to data stored separately (many allowed per table).
