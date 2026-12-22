---
title: "Types of NoSQL Databases"
summary: "Key-value, document, column-family and graph databases: data model, sample commands, strengths, limits and how to choose."
---

# Types of NoSQL Databases

NoSQL systems are usually grouped into four families by the **shape of the data** they store.

> [!NOTE]
> The database commands on this page are short illustrations of each query language. They were not executed while preparing these notes.

---

## 1. Key-Value Databases

A giant hash table: a unique **key** maps to a **value** that the database treats mostly as opaque.

Examples: Redis, Riak, Amazon DynamoDB (which also supports documents).

```text
SET session:9f2 "user=7;theme=dark"
GET session:9f2
EXPIRE session:9f2 3600
DEL session:9f2
```

| Strengths | Limits |
| :--- | :--- |
| Very fast lookup by key | Cannot search inside values in a basic store |
| Simple to shard | No joins |
| Easy expiry for caches | Relationships handled by the application |

**Use for:** caches, sessions, shopping carts, counters.

Redis also offers lists, sets, hashes and sorted sets, so its values are not purely opaque.

---

## 2. Document Databases

Stores self-describing **documents** (JSON or BSON). Documents in one collection may have different fields. The database can index and query inside them.

Examples: MongoDB, CouchDB.

```javascript
db.students.insertOne({
  _id: 1, name: "Asha",
  courses: [ { code: "BACSE202", credits: 4 } ]
})
db.students.find({ "courses.code": "BACSE202" }, { name: 1 })
db.students.updateOne({ _id: 1 }, { $set: { city: "Vellore" } })
db.students.deleteOne({ _id: 1 })
```

| Relational term | Document term |
| :--- | :--- |
| Table | Collection |
| Row | Document |
| Column | Field |
| Primary key | `_id` |
| Join | Embedding, or `$lookup` in MongoDB |

**Use for:** catalogues, user profiles, content management.

**Limits:** duplicated data must be kept in step; queries that cross many documents are costlier.

---

## 3. Column-Family (Wide-Column) Databases

Data is organised by **row key**, then by **column families** holding columns. Rows may have different columns, and missing ones take no space.

Examples: Apache Cassandra, HBase, Google Bigtable.

| Row key | Family `profile` | Family `marks` |
| :--- | :--- | :--- |
| `s1` | `name=Asha`, `city=Vellore` | `dbms=91` |
| `s2` | `name=Ben` | `dbms=84`, `os=77` |

In Cassandra, the **partition key** picks the node and **clustering columns** sort rows within the partition.

```sql
CREATE TABLE readings (
  sensor_id int,
  taken_at  timestamp,
  value     double,
  PRIMARY KEY (sensor_id, taken_at)
);

SELECT * FROM readings
WHERE sensor_id = 5 AND taken_at > '2026-01-01';
```

**Use for:** time series, event logs, heavy write loads.

**Limits:** tables are designed per query; ad hoc queries and joins are poorly supported.

> [!IMPORTANT]
> A **wide-column store** is not the same as a **columnar analytics database**. The latter stores each column contiguously to speed up aggregation.

---

## 4. Graph Databases

Data is a **property graph**: **nodes** (entities), **relationships** (directed, typed edges), and **properties** on both.

Examples: Neo4j, Amazon Neptune.

```mermaid
flowchart LR
    A["Asha"] -->|"FRIEND"| B["Ben"]
    B -->|"FRIEND"| C["Chitra"]
    A -->|"ENROLLED"| D["DBMS"]
    C -->|"ENROLLED"| D
```

```cypher
MATCH (a:Person {name: 'Asha'})-[:FRIEND]->()-[:FRIEND]->(fof)
RETURN fof.name;
```

This finds friends of friends. On the graph above, the answer is Chitra.

| Strengths | Limits |
| :--- | :--- |
| Fast multi-hop traversal | Harder to shard, since edges cross nodes |
| Relationships are first class | Not ideal for bulk aggregation over all data |
| Easy to add new relationship types | Fewer shared standards than SQL |

**Use for:** social networks, recommendations, fraud rings, route finding.

---

## 5. Comparison

| | Key-value | Document | Column-family | Graph |
| :--- | :--- | :--- | :--- | :--- |
| Unit | Key and value | Document | Row with column families | Node and edge |
| Query by | Key | Key or any indexed field | Partition and clustering keys | Pattern and traversal |
| Schema | None | Flexible | Flexible columns | Flexible |
| Horizontal scaling | Excellent | Good | Excellent | Harder |
| Aggregate-oriented | Yes | Yes | Yes | No |
| Example | Redis | MongoDB | Cassandra | Neo4j |

---

## 6. Choosing One

| Requirement | Choose |
| :--- | :--- |
| Login sessions with expiry | Key-value |
| Product catalogue with varied attributes | Document |
| Millions of sensor readings per hour | Column-family |
| "People you may know" | Graph |
| Money transfers with strict integrity | Relational (or a store with full ACID transactions) |

---

### One record in each model

Student `s1`, named Asha, takes `BACSE202` and scores 91.

| Model | Stored form |
| :--- | :--- |
| Key-value | Key `student:s1`, value is the whole record as a string |
| Document | One document with a nested `courses` array |
| Column-family | Row key `s1`, families `profile` and `marks` |
| Graph | Node `Student`, edge `ENROLLED {score: 91}` to node `Course` |

To ask "who scored above 90 in `BACSE202`?":

- **Key-value:** read and check every record, unless the application keeps its own index.
- **Document:** query the nested field, with an index on it.
- **Column-family:** keep a table partitioned by course and clustered by score.
- **Graph:** start at the course node and filter its incoming edges.

---

## 7. Scaling Operations

- **Scale out:** add a node; the cluster rebalances shards onto it.
- **Scale in:** remove a node; its data is moved to others first.
- **Replication** keeps copies for failover. **Backups** are still needed, because a mistaken delete is replicated too.

---

## 8. Common Mistakes

- **Treating a document store as schema-less in practice.** Code still depends on field names.

- **Mixing up column-family and columnar storage.**

- **Using a graph database for simple key lookups.** It adds nothing.

- **Modelling a document database like normalized tables.** It forces many lookups.

---

## 9. Exam Notes

### Checklist

- [ ] Four types with data model and one example each
- [ ] A use case and a limit for each
- [ ] Document terms versus relational terms
- [ ] Partition key and clustering column
- [ ] Node, relationship, property

### Likely Questions

1. **Key-value versus document database?**
   - A key-value store treats the value as opaque; a document store can query and index inside it.

2. **Which type suits friend-of-friend queries, and why?**
   - Graph, because it follows stored relationships directly instead of repeated joins.

3. **What does a partition key do?**
   - Determines which node holds the rows.
