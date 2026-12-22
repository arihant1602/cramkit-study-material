---
title: "NoSQL Data Modeling, Distribution and MapReduce"
summary: "Aggregate-oriented modeling, embedding versus referencing, sharding and replication models, consistent hashing, and a worked MapReduce job."
---

# NoSQL Data Modeling, Distribution and MapReduce

Relational design starts from the data and normalizes it. NoSQL design usually starts from the **queries** the application will run.

---

## 1. Aggregates

An **aggregate** is a group of related data treated as one unit: read together, written together and stored on the same node.

```json
{
  "order_id": 501,
  "customer": { "id": 7, "name": "Asha" },
  "items": [
    { "product": "Pen", "qty": 10, "price": 5 },
    { "product": "Book", "qty": 2, "price": 120 }
  ],
  "total": 290
}
```

A relational design would spread this over `orders`, `customers`, `order_items` and `products`.

- Key-value, document and column-family stores are **aggregate-oriented**.
- Graph databases are **not**: they focus on small records with many links.

Atomicity is usually guaranteed **within one aggregate**.

---

## 2. Modeling Techniques

### Embed or reference

| | Embed | Reference |
| :--- | :--- | :--- |
| Data | Nested inside the parent | Stored separately, linked by id |
| Reads | One lookup | Several lookups or application joins |
| Updates to shared data | Many copies to change | One place |
| Good for | Small, owned, read together | Large, shared or unbounded lists |

### Other common patterns

- **Denormalization:** copy data to avoid joins, and accept the job of updating the copies.
- **Query-first design:** one table or collection per important query.
- **Composite keys:** such as `user:7:order:501`, so related keys can be found.
- **Materialized views:** precomputed results, such as sales per day.
- **Bucketing:** group time-series readings into one record per hour.

---

### Worked design: an online store

| Query | Design |
| :--- | :--- |
| Show one order with its items | One `orders` document with items embedded |
| List a customer's recent orders | Index or second collection keyed by `(customer_id, date)` |
| Show a product page | One `products` document |
| Daily sales per product | Precomputed view, refreshed by a batch job |

- Item **price is copied** into the order. This is deliberate: an old order must keep the price paid.

- The customer's **email is referenced**, not copied, because it changes and must be correct everywhere.

- Reviews are stored **separately**, since their number is unbounded.

---

## 3. Distribution Models

### Single server

No distribution. It is the simplest choice and often enough.

### Sharding

Different data goes to different nodes. The **shard key** decides where.

| Method | How | Strength | Weakness |
| :--- | :--- | :--- | :--- |
| Range | Key ranges per shard | Efficient range scans | Hotspots, for example with timestamps |
| Hash | Hash of the key | Even spread | Range queries touch all shards |
| Directory | A lookup table | Flexible | The directory must be available |

### Why consistent hashing

With `hash mod n`, changing $n$ moves most keys. For integer hashes 0 to 59, going from 4 to 5 nodes keeps a key in place only when `h mod 4 == h mod 5`, which happens for 12 of the 60 values. So **80%** move.

**Consistent hashing** places nodes and keys on a ring; each key goes to the next node clockwise. Adding a node moves only the keys in the arc it takes over, about $1/n$ of them on average. **Virtual nodes** (many positions per server) even out the load.

Ring positions 0 to 99 with nodes A at 10, B at 40 and C at 70:

| Key position | Node |
| :---: | :---: |
| 5 | A |
| 25 | B |
| 55 | C |
| 85 | A (wraps around) |

Adding D at 55 moves only keys in the range 41 to 55, from C to D.

### Replication

| | Primary-replica (master-slave) | Peer-to-peer |
| :--- | :--- | :--- |
| Writes go to | The primary only | Any replica |
| Reads scale | Yes, from replicas | Yes |
| Writes scale | No | Yes |
| Failure | Promote a new primary | Others carry on |
| Main problem | Replica lag | Write conflicts |

### Combining them

Production systems usually **shard and replicate**: each shard is held by a replica set. With 4 shards and 3 copies, there are 12 data copies of shards across the cluster.

---

## 4. MapReduce

**MapReduce** is a programming model for processing large data in parallel. The computation moves to the nodes that hold the data.

```mermaid
flowchart LR
    I["Input splits"] --> M["Map: emit key and value pairs"]
    M --> S["Shuffle and sort: group by key"]
    S --> R["Reduce: combine values of each key"]
    R --> O["Output"]
```

- `map(record) → list of (key, value)`
- `reduce(key, list of values) → result`
- An optional **combiner** pre-aggregates on the map node to cut network traffic.

The framework handles splitting, scheduling and re-running failed tasks.

### Worked example: revenue per product

Input, in two splits:

| Split | Records `(product, qty, price)` |
| :---: | :--- |
| 1 | `(Pen, 10, 5)`, `(Book, 2, 120)` |
| 2 | `(Pen, 4, 5)`, `(Bag, 1, 700)`, `(Book, 1, 120)` |

**Map output:**

| Split | Pairs |
| :---: | :--- |
| 1 | `(Pen, 50)`, `(Book, 240)` |
| 2 | `(Pen, 20)`, `(Bag, 700)`, `(Book, 120)` |

**After shuffle:** `Bag: [700]`, `Book: [240, 120]`, `Pen: [50, 20]`.

**Reduce:** `Bag = 700`, `Book = 360`, `Pen = 70`.

### Runnable simulation

```python
from collections import defaultdict

splits = [
    [("Pen", 10, 5), ("Book", 2, 120)],
    [("Pen", 4, 5), ("Bag", 1, 700), ("Book", 1, 120)],
]

def map_fn(record):
    product, qty, price = record
    yield product, qty * price

def reduce_fn(key, values):
    return sum(values)

groups = defaultdict(list)
for split in splits:
    for record in split:
        for key, value in map_fn(record):
            groups[key].append(value)

result = {k: reduce_fn(k, v) for k, v in sorted(groups.items())}
print(result)
```

```text
{'Bag': 700, 'Book': 360, 'Pen': 70}
```

### Combiner safety

A combiner is safe for **sum, count, max and min**, which are associative and commutative. It is **not** safe to average averages. For values `[2, 4]` on one node and `[12]` on another, the average of averages is $(3 + 12)/2 = 7.5$, but the true average is $18/3 = 6$. Emit `(sum, count)` pairs instead.

---

## 5. Common Mistakes

- **Choosing a shard key with few values** (such as gender). The data cannot spread.

- **Using an increasing key with range sharding.** All new writes hit one shard.

- **Confusing sharding and replication.** Sharding splits; replication copies.

- **Forgetting the shuffle step.** Reduce needs all values of a key together.

- **Embedding unbounded arrays.** Records grow without limit.

---

## 6. Exam Notes

### Checklist

- [ ] Aggregate definition
- [ ] Embed versus reference
- [ ] Range and hash sharding, consistent hashing
- [ ] Primary-replica versus peer-to-peer
- [ ] Map, shuffle, reduce, combiner

### Likely Questions

1. **Why are aggregates useful in a cluster?**
   - Data used together stays on one node, so fewer cross-node operations are needed.

2. **What problem does consistent hashing solve?**
   - Adding or removing a node moves only a small share of keys.

3. **Write map and reduce for word count.**
   - Map emits `(word, 1)` for each word; reduce sums the ones for each word.
