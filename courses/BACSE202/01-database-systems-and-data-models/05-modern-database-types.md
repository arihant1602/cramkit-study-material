---
title: "Modern Database Types"
summary: "Architecture, data representation, query models, worked calculations, strengths, limitations, and polyglot persistence across relational, semi-structured, graph, vector, time-series, distributed, and unstructured databases."
---

# Modern Database Types

For decades, software teams tried to force every single kind of data into one **relational database**—tables, rows, columns, and SQL. Modern platforms generate wildly diverse workloads at once: strict bank transfers, nested product JSON, billions of IoT temperature pings, multi-hop fraud graphs, LLM semantic embeddings, global shopping carts, and petabytes of raw video files. Trying to optimize one engine for all seven workloads creates massive bottlenecks.

This drove the shift to **Polyglot Persistence**: partitioning an application by workload and pairing each workload with the specialized database type whose data model, indexing, and consistency rules match it best.

> [!NOTE]
> Industry diagrams commonly illustrate the **data spectrum** as roughly **20% structured data** (tables/rows) and **80% semi-structured & unstructured data** (JSON, logs, PDFs, audio, video). Treat 20/80 as a widely cited rule of thumb for intuition rather than a fixed measured law.

```mermaid
flowchart LR
    S["Structured (~20%): Relational DBs (Tables, Rows, Strict Schema)"]
    SS["Semi-Structured: Document / XML / Graph (JSON, Tags, Nodes & Edges)"]
    U["Unstructured (~80% total non-structured): Data Lakes / Object Stores (Images, Video, PDFs, Logs)"]
    S --- SS --- U
```

---

## 1. Relational Databases (RDBMS)

### Intuition & Data Model
Think of interconnected, strictly typed spreadsheets where every column has one allowed data type and cross-sheet references are guaranteed never to dangle. Data is modeled as **relations (tables)** composed of **tuples (rows)** and **attributes (columns)** linked via **Primary Keys** and **Foreign Keys**.

### Architecture & Indexing
- Enforces **Schema-on-Write** (all tables, types, and constraints must be declared upfront via DDL before rows can be inserted).
- Stores fixed-size disk pages (typically 4 KB–16 KB) indexed primarily with **B+-trees** and hash indexes.
- Guarantees full **ACID** transactions (*Atomicity, Consistency, Isolation, Durability*).

### Query Model Example (SQL)
```sql
SELECT c.Name, SUM(o.Amount) AS TotalSpent
FROM CUSTOMERS c
JOIN ORDERS o ON c.CustomerID = o.CustomerID
WHERE o.OrderDate >= '2026-01-01'
GROUP BY c.Name
HAVING SUM(o.Amount) > 10000;
```

### Strengths, Limitations & Use Cases
- **Strengths:** Strong mathematical foundation, rock-solid ACID integrity, unmatched ad-hoc query flexibility via declarative SQL, mature tooling and ecosystem.
- **Limitations:** Rigid schema migrations (`ALTER TABLE`) on huge live tables; deep multi-hop recursive joins slow down exponentially; horizontal write sharding across regions is harder than in leaderless NoSQL stores; poor fit for giant video blobs.
- **Best Use Cases:** Banking ledgers, ERP systems, payroll, airline/railway reservations, inventory accounting.
- **Representative Systems:** PostgreSQL, MySQL, Oracle Database, Microsoft SQL Server.

---

## 2. Semi-Structured Databases (Document & XML Stores)

### Intuition & Data Model
Instead of forcing every product in an e-commerce store into one table full of empty `NULL` columns (a smartphone has `RAM` and `Processor`; a T-shirt has `Size` and `Fabric`), each record is stored as a **self-describing document** carrying its own field names/tags alongside values.

- **Formats:** **JSON**, **BSON** (Binary JSON adding typed dates/integers), and **XML**.
- Documents are grouped into **collections**; sibling documents inside the exact same collection can have completely different shapes.

### Architecture & Indexing
- Uses **Schema-on-Read** (flexible/dynamic schema—structure is interpreted when reading, though optional validation rules exist).
- Co-locates related hierarchical data (nested objects and arrays) together inside one contiguous document, avoiding multi-table `JOIN`s for common entity fetches.
- Supports secondary B-tree indexes on nested fields and built-in horizontal sharding across commodity servers.

### Data Representation & Query Model Example (JSON / MongoDB & XML)
```json
// Document 1 in collection "products"
{
  "_id": "P101",
  "category": "smartphone",
  "name": "Nova X5",
  "specs": { "ram_gb": 12, "storage_gb": 256 },
  "tags": ["5g", "oled"]
}

// Document 2 in the SAME collection "products" (different attributes!)
{
  "_id": "P209",
  "category": "apparel",
  "name": "Cotton Crewneck",
  "size": "L",
  "fabric": "100% Organic Cotton"
}
```

```javascript
// MongoDB query: find smartphones with at least 8 GB RAM
db.products.find(
  { category: "smartphone", "specs.ram_gb": { $gte: 8 } },
  { name: 1, "specs.ram_gb": 1, _id: 0 }
);
```

Equivalent XML self-describing snippet:
```xml
<product id="P101" category="smartphone">
  <name>Nova X5</name>
  <specs ram_gb="12" storage_gb="256" />
</product>
```

### Strengths, Limitations & Use Cases
- **Strengths:** Rapid prototyping when schemas evolve weekly; natural match for JSON REST APIs and object hierarchies; zero sparse `NULL` table sprawl; easy horizontal scaling.
- **Limitations:** No universal cross-document join efficiency (duplicating data across documents risks inconsistency if updated carelessly); weaker historical multi-document constraint enforcement than RDBMSs (though modern MongoDB supports multi-document ACID transactions at higher cost).
- **Best Use Cases:** Product catalogs, content management systems (CMS), user profiles, web clickstreams, mobile app backends.
- **Representative Systems:** MongoDB, Couchbase, Firebase Firestore, Amazon DocumentDB (native XML: BaseX).

---

## 3. Graph Databases

### Intuition & Data Model
In relational tables, relationships are *computed at query time* by matching Foreign Keys via expensive `JOIN`s. A **graph database** treats **relationships as first-class stored citizens**, ideal whenever *how things are connected* matters as much as the entities themselves.

In the **Property Graph Model**:
- **Nodes (Vertices):** Represent entities, optionally tagged with **labels** (e.g., `:Person`, `:Company`, `:Device`).
- **Edges (Relationships):** Directed, **typed** links connecting two nodes (e.g., `[:KNOWS]`, `[:WORKS_FOR]`, `[:SHARES_IP]`).
- **Properties:** Key-value metadata pairs attached to **both** nodes and edges (e.g., `since: 2023` on `[:WORKS_FOR]`).

```mermaid
flowchart LR
    A["Alice (:Person, role: Engineer)"] -->|"KNOWS (since: 2022)"| B["Bob (:Person, role: Lead)"]
    A -->|"WORKS_FOR (dept: AI)"| T["TechCorp (:Company)"]
    B -->|"MANAGES (team: Core)"| T
    C["Carol (:Person, role: Analyst)"] -->|"KNOWS (since: 2024)"| B
```

### Architecture & Indexing: Index-Free Adjacency
- Traditional SQL finds "friends of friends of friends" (3 hops) by joining the `FRIENDS` table to itself three times, checking indexes of size $O(\log N)$ per step across exploding candidate sets.
- Native graph engines (like Neo4j) implement **index-free adjacency**: each node physically stores **direct memory/disk pointers** to its adjacent edges and neighbor nodes. Hopping from one node to its connected neighbor takes **$O(1)$ per edge** relative to total graph size—traversal time depends on the *local neighborhood explored*, not the millions of unrelated nodes elsewhere in the graph!

### Query Model Example (Cypher)
```cypher
// Find 2-to-3-hop connections to Alice who work at TechCorp
MATCH (a:Person {name: 'Alice'})-[:KNOWS*1..3]->(colleague:Person)-[:WORKS_FOR]->(c:Company {name: 'TechCorp'})
WHERE colleague <> a
RETURN DISTINCT colleague.name;
```

### Strengths, Limitations & Use Cases
- **Strengths:** Orders-of-magnitude faster deep multi-hop traversals and pattern matching; expressive, visual query languages (Cypher, Gremlin); intuitive modeling of tangled many-to-many networks.
- **Limitations:** Poor fit for massive bulk tabular aggregations (e.g., summing 100 million invoices across the entire dataset); sharding highly connected graphs across servers is notoriously hard because edges frequently cross machine boundaries.
- **Best Use Cases:** Social networks, real-time fraud-ring detection, recommendation engines, knowledge graphs, network/IT dependency mapping, supply-chain routing.
- **Representative Systems:** Neo4j, Amazon Neptune, ArangoDB, TigerGraph.

---

## 4. Vector Databases

### Intuition & Data Model
Exact keyword search (`LIKE '%dog%'`) completely misses documents containing `"puppy"`, `"canine"`, or `"golden retriever"` because their letters do not match. Machine learning models (such as LLMs and vision transformers) solve this by mapping text, images, or audio into **vector embeddings**—dense lists of floating-point numbers $\mathbf{v} \in \mathbb{R}^d$ (often $d = 384$ to $3072$ dimensions) positioned so that **semantically similar items land close together in geometric space**.

A **vector database** stores these high-dimensional vectors alongside IDs and metadata tags (source URL, category, date) and retrieves the **$k$ closest neighbors** to a query vector.

```mermaid
flowchart LR
    Doc["Knowledge Base (PDFs / FAQs)"] --> Emb1["Embedding Model (LLM)"]
    Emb1 --> VDB["Vector Database (ANN Index + Metadata)"]
    Q["User Question: parcel arrived crushed"] --> Emb2["Embedding Model"]
    Emb2 -->|"Top-k Similarity Search"| VDB
    VDB -->|"Relevant Policy Chunks"| LLM["Generator LLM (RAG Response)"]
```

### Exact Similarity Formulas & Fully Worked Numerical Example

Given query vector $\mathbf{u} = (u_1, \dots, u_d)$ and stored vector $\mathbf{v} = (v_1, \dots, v_d)$:

1. **Cosine Similarity** (measures the cosine of the angle $\theta$ between vectors; **scale-invariant**, range $[-1, 1]$, higher = more similar):
   $$\cos(\theta) = \frac{\mathbf{u} \cdot \mathbf{v}}{\|\mathbf{u}\| \, \|\mathbf{v}\|} = \frac{\sum_{i=1}^{d} u_i v_i}{\sqrt{\sum_{i=1}^{d} u_i^2}\,\sqrt{\sum_{i=1}^{d} v_i^2}}$$
2. **Euclidean ($L_2$) Distance** (straight-line distance; **scale-sensitive**, range $[0, \infty)$, lower = more similar):
   $$d_{L_2}(\mathbf{u}, \mathbf{v}) = \sqrt{\sum_{i=1}^{d} (u_i - v_i)^2}$$
3. **Dot (Inner) Product** (**scale-sensitive**; equals cosine similarity only when vectors are unit-normalized $\|\mathbf{u}\| = \|\mathbf{v}\| = 1$):
   $$\mathbf{u} \cdot \mathbf{v} = \sum_{i=1}^{d} u_i v_i$$

**Worked Numerical Example:** Let query $\mathbf{u} = [3, 4, 0]$ and three stored vectors be:
- $\mathbf{v}_1 = [4, 3, 0]$ (semantically similar item)
- $\mathbf{v}_2 = [0, 1, 2]$ (unrelated item)
- $\mathbf{v}_3 = [6, 8, 0] = 2\mathbf{u}$ (exact same semantic direction, doubled magnitude)

Step 1 — Compute norms:
- $\|\mathbf{u}\| = \sqrt{3^2 + 4^2 + 0^2} = \sqrt{25} = 5$
- $\|\mathbf{v}_1\| = \sqrt{4^2 + 3^2 + 0^2} = \sqrt{25} = 5$
- $\|\mathbf{v}_2\| = \sqrt{0^2 + 1^2 + 2^2} = \sqrt{5} \approx 2.2361$
- $\|\mathbf{v}_3\| = \sqrt{6^2 + 8^2 + 0^2} = \sqrt{100} = 10$

Step 2 — Compare all three metrics:

| Pair | Dot Product $\mathbf{u} \cdot \mathbf{v}$ | Cosine Similarity $\cos(\theta)$ | Euclidean Distance $L_2$ | Interpretation |
| :--- | :--- | :--- | :--- | :--- |
| $(\mathbf{u}, \mathbf{v}_1)$ | $3(4)+4(3)+0(0) = \mathbf{24}$ | $\dfrac{24}{5 \times 5} = \mathbf{0.9600}$ | $\sqrt{(3-4)^2+(4-3)^2+0^2} = \sqrt{2} \approx \mathbf{1.4142}$ | Very close in **both** angle and distance. |
| $(\mathbf{u}, \mathbf{v}_2)$ | $3(0)+4(1)+0(2) = \mathbf{4}$ | $\dfrac{4}{5\sqrt{5}} \approx \mathbf{0.3578}$ | $\sqrt{3^2+3^2+(-2)^2} = \sqrt{22} \approx \mathbf{4.6904}$ | Far apart in **both** angle and distance. |
| $(\mathbf{u}, \mathbf{v}_3)$ | $3(6)+4(8)+0(0) = \mathbf{50}$ | $\dfrac{50}{5 \times 10} = \mathbf{1.0000}$ | $\sqrt{(-3)^2+(-4)^2+0^2} = \sqrt{25} = \mathbf{5.0000}$ | **Scale check:** Cosine rates $\mathbf{v}_3$ as *perfect match* ($1.0$), Dot ranks it *above* $\mathbf{v}_1$, yet $L_2$ judges it *farther* than $\mathbf{v}_2$ ($5.0 > 4.6904$) purely due to magnitude! |

### Architecture & Indexing: Approximate Nearest Neighbor (ANN) Intuition
Exact brute-force k-NN compares the query against all $N$ stored vectors—costing $O(N \cdot d)$ per query (far too slow for 100 million 1536-D vectors). Vector databases trade a tiny fraction of recall (e.g., 98% accuracy instead of 100%) for millisecond latency using **Approximate Nearest Neighbor (ANN)** indexes:

- **HNSW (Hierarchical Navigable Small World):** Builds multi-layered proximity graphs where upper layers contain sparse long-range "expressway" links and lower layers contain dense local links. Search greedily zooms in from coarse top layers to exact neighborhood at the bottom.
- **IVF (Inverted File Index):** Clusters vectors into Voronoi cells (via k-means); at query time, the engine searches only the few closest clusters instead of the entire dataset.
- **Product Quantization (PQ):** Compresses floating-point vectors into compact byte codes to fit huge indexes into RAM.

### Query Model Example (Python-Style Client Pseudocode)
```python
# Retrieve top 3 support policy chunks semantically closest to query vector
results = vector_collection.search(
    query_vector=embed("my parcel arrived crushed"),
    metric="cosine",
    top_k=3,
    filter={"region": "IN", "doc_type": "refund_policy"}
)
```

### Strengths, Limitations & Use Cases
- **Strengths:** Enables meaning-based semantic retrieval across text, images, audio, and video; combines vector similarity with structured metadata filtering; foundational for **RAG (Retrieval-Augmented Generation)**.
- **Limitations:** Not designed for strict ACID financial transactions or multi-table relational joins; high RAM footprint for HNSW indexes; embeddings must be recomputed if the underlying ML model version changes.
- **Best Use Cases:** RAG chatbots, semantic document search, reverse image search, audio fingerprinting, duplicate/plagiarism detection.
- **Representative Systems:** Milvus, Pinecone, Weaviate, Qdrant *(plus relational convergence via PostgreSQL `pgvector`)*.

---

## 5. Time-Series Databases (TSDB)

### Intuition & Data Model
Think of a hospital heart-rate monitor, stock ticker, or fleet of 10,000 refrigerated delivery trucks sending readings **every second**. Every fact is anchored to a **mandatory timestamp** and almost always **appended** at the current time rather than randomly updated later.

A typical TSDB data point has four parts:
- **Timestamp:** Exact time of measurement (nanosecond/millisecond precision).
- **Measurement / Metric Name:** What is observed (e.g., `truck_temp`).
- **Tags / Labels (indexed metadata):** Low-cardinality identifiers (`truck_id=T42`, `zone=south`).
- **Fields (values):** Changing numeric measurements (`celsius=4.2`, `humidity=61.5`).

### Architecture & Key Mechanisms
- **Append-only, time-partitioned storage:** Writes stream into time-ordered chunks/SSTables (LSM-tree-style), sustaining millions of writes per second without random B-tree page splits.
- **Specialized Compression:** Sequential timestamps grow almost linearly (so **delta-of-delta encoding** shrinks 64-bit timestamps down to a few bits!), and slowly drifting floats compress tightly with XOR/Gorilla encoding—often cutting storage by **10× or more**.
- **Downsampling & Windowing:** Raw 1-second data stays crisp for a week, then automatically aggregates into **5-minute or 1-hour summaries** (avg, min, max, count) to keep historical charts fast and cheap.
- **Retention Policies (TTL):** Automatically drop expired high-resolution chunks after a configured window (e.g., delete raw points older than 30 days, keep hourly averages for 3 years) with zero expensive row-by-row `DELETE`.

### Worked Downsampling Numerical Example

Raw 1-minute temperature stream from `truck_id=T42`:

| Timestamp | `10:00` | `10:01` | `10:02` | `10:03` | `10:04` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Reading (°C) | `20.2` | `20.6` | `21.0` | `21.4` | `21.8` |

After applying a **5-minute tumbling window** (`[10:00, 10:05)`):
- **count** = $5$
- **min** = `20.2 °C`, **max** = `21.8 °C`
- **avg** = $\dfrac{20.2 + 20.6 + 21.0 + 21.4 + 21.8}{5} = \dfrac{105.0}{5} = \mathbf{21.0\text{ °C}}$

Five raw rows collapse into **one summary row** — reducing storage and scan cost by **80%** for year-long trend graphs.

### Query Model Example (TimescaleDB SQL)
```sql
SELECT
    time_bucket('5 minutes', recorded_at) AS window_start,
    truck_id,
    AVG(celsius) AS avg_temp,
    MIN(celsius) AS min_temp,
    MAX(celsius) AS max_temp
FROM truck_telemetry
WHERE recorded_at >= NOW() - INTERVAL '24 hours'
GROUP BY window_start, truck_id
ORDER BY window_start DESC;
```

### Strengths, Limitations & Use Cases
- **Strengths:** Extreme append-only ingest throughput; dramatic compression ratios; built-in temporal windowing, gap-filling, downsampling, and automatic TTL expiration.
- **Limitations:** Poor fit for frequent random `UPDATE`/`DELETE` mutations across historical keys or complex normalized OLTP entity relationships.
- **Best Use Cases:** IoT sensor telemetry, server/DevOps observability metrics, smart-grid metering, financial tick data, cold-chain logistics tracking.
- **Representative Systems:** InfluxDB, Prometheus, TimescaleDB (PostgreSQL extension).

---

## 6. Distributed Databases

### Intuition & Data Model
When data volume, write throughput, or global user latency exceeds what **one physical machine** can handle—or when losing one data center must never take the app offline—storage and processing are spread across **multiple networked servers** in a **shared-nothing** architecture (each node has its own CPU, RAM, and disk). Depending on the engine, the logical model may be relational/NewSQL (CockroachDB, Google Spanner) or wide-column/NoSQL (Apache Cassandra).

### Core Principles: Sharding, Replication & CAP Theorem

1. **Sharding (Horizontal Partitioning):** Splitting rows across nodes so each server stores only a fraction of the total data (range-based, hash-based, or **consistent hashing ring topology** where adding/removing a node moves only a minimal share of keys).
2. **Replication:** Copying each shard onto multiple nodes ($N$ replicas) across racks or regions for **fault tolerance** and local read speed.
   - *Quorum intuition (leaderless systems like Cassandra):* If there are $N$ replicas, writes wait for $W$ acknowledgments, and reads query $R$ replicas, then **$W + R > N$** guarantees at least one overlapping node holds the latest write!
     - Example: $N = 5, W = 3, R = 3 \implies W + R = 6 > 5$ (strong overlap: no missed latest write).
     - Contrast: $N = 5, W = 2, R = 2 \implies W + R = 4 \le 5$ (possible stale read if the 2 read nodes miss the 2 written nodes).
3. **CAP Theorem Intuition:** During a **Network Partition ($P$)** (when two server groups cannot communicate across the network), a distributed store **must choose** between:
   - **Consistency ($C$ — linearizability):** Refuse writes/reads on the isolated minority side so no client ever reads stale data (**CP**, e.g., Google Spanner, CockroachDB).
   - **Availability ($A$):** Keep accepting reads and writes on every reachable node, reconciling conflicting versions later via **eventual consistency** (**AP**, e.g., Apache Cassandra).
   *(Deep dive into fragmentation, replication, 2PC, and CAP/BASE appears in Module 5.)*

```mermaid
flowchart LR
    C["Client App"] -->|"Write key K"| A["Node A (Coordinator)"]
    A -->|"Replica 1"| B["Node B"]
    A -->|"Replica 2"| F["Node F"]
    B --- CD["Node C"]
    CD --- D["Node D"]
    D --- E["Node E"]
    E --- F
    F --- A
```

### Query Model Example (Cassandra CQL — Partition Key Aware)
```sql
-- Must query by partition key (user_id) to hit one shard without scattering across all nodes
SELECT item_id, qty, updated_at
FROM shopping_cart
WHERE user_id = 'U-8421'
LIMIT 20;
```

### Strengths, Limitations & Use Cases
- **Strengths:** Massive linear horizontal scale; zero single point of failure; low geographic latency by pinning shards close to users; survives entire data-center outages.
- **Limitations:** Operational complexity; cross-shard joins and transactions carry network round-trip latency; AP systems require conflict resolution (e.g., last-write-wins or CRDTs) and eventual-consistency handling inside apps.
- **Best Use Cases:** Global shopping carts, messaging histories, ride-sharing location grids, multi-region banking ledgers (NewSQL), massive web-scale session stores.
- **Representative Systems:** Apache Cassandra, Google Spanner, CockroachDB, Amazon DynamoDB.

---

## 7. Unstructured Databases / Object Stores & Data Lakes

### Intuition & Data Model
Videos (`MP4`), MRI scans (`DICOM`), PDF invoices, voice calls, emails, and raw server logs do **not** fit neatly into rows, JSON trees, or edges. An **object store** acts like a limitless, durable cloud locker with a **flat namespace**: every file is stored as an immutable **binary blob (object)** addressed by a unique **key** inside a **bucket**, paired with descriptive key-value **metadata tags**.

### Architecture: Data Lake & Search Indexing
- **Schema-on-Read (Data Lake):** Raw files are ingested *as-is* without expensive upfront transformation; analytical engines (Spark, Trino, ML pipelines) apply structure only when reading them later.
  - *Contrast with Data Warehouse:* A warehouse transforms and enforces structured schemas *before* loading (schema-on-write, BI dashboards); a **Data Lake** accepts raw unstructured/semi-structured/structured dumps cheaply for analytics and AI training.
- **Search Indexing Companion Layer:** Because you cannot run `SELECT` inside 50 million binary PDFs directly, architectures pair object storage with a **full-text search index** (such as Elasticsearch/OpenSearch) maintaining an **inverted index** (mapping every extracted word → list of object keys containing that word + positions) for instant keyword retrieval.

### Data Representation & Access Example
```json
{
  "bucket": "ecom-invoices-prod",
  "object_key": "2026/08/inv_904218.pdf",
  "content_type": "application/pdf",
  "size_bytes": 184320,
  "metadata": {
    "order_id": "ORD-77821",
    "region": "ap-south-1",
    "indexed_status": "done"
  }
}
```

### Strengths, Limitations & Use Cases
- **Strengths:** Virtually infinite capacity, extreme durability (multi-zone erasure coding), lowest cost per gigabyte, no size limits choking RDBMS buffer pools.
- **Limitations:** Not designed for small in-place row updates (objects are immutable—modifying one byte means rewriting the whole object); no native SQL joins or ACID row locking; needs external indexing/metadata catalogs for fast search.
- **Best Use Cases:** Product images/videos, legal PDF archives, audio call recordings, raw clickstream/log archives, ML training datasets, database backups.
- **Representative Systems:** Amazon S3, Azure Blob Storage, Google Cloud Storage, Hadoop HDFS *(paired with Elasticsearch/OpenSearch for search)*.

---

## 8. Comprehensive Comparison of All Seven Database Types

| Database Type | Data Model | Schema Strategy | Core Storage / Indexing | Query Language / Access | Consistency & Scaling | Key Strengths | Key Limitations | Best Use Cases | Representative Systems |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Relational** | 2D Tables (relations), rows, columns | Schema-on-write (strict DDL) | Disk pages + B+-tree / hash indexes | Declarative **SQL** | Strong **ACID**; mostly vertical scale (read replicas) | Integrity, complex joins, mature SQL | Rigid schema, slow deep recursion, hard write sharding | Banking, ERP, payroll, bookings | PostgreSQL, MySQL, Oracle, SQL Server |
| **2. Semi-Structured** | JSON / BSON / XML documents in collections | Schema-on-read (flexible) | Contiguous documents + secondary field indexes | Document DSL / MQL / XPath / XQuery | Configurable (eventual or multi-doc ACID); easy horizontal scale | Agile evolution, matches REST APIs, no sparse NULLs | Duplication risk, weaker cross-collection joins | Catalogs, CMS, user profiles, clickstreams | MongoDB, Couchbase, Firebase |
| **3. Graph** | Property graph (nodes, directed edges, properties) | Flexible / optional constraints | **Index-free adjacency** (direct neighbor pointers) | **Cypher**, Gremlin, SPARQL | ACID on single cluster; hard to shard densely | Ultra-fast multi-hop traversal | Weak on global tabular scans/aggregations | Social graphs, fraud rings, recommendations | Neo4j, Amazon Neptune, ArangoDB |
| **4. Vector** | High-dimensional embeddings $\mathbb{R}^d$ + metadata | Fixed vector dim + flexible metadata | **ANN indexes** (HNSW, IVF, PQ) | Similarity API (Cosine, $L_2$, dot) + filters | Tunable/eventual; scales horizontally across shards | Semantic meaning search, multimodal AI | High RAM cost, no complex joins/ACID ledgers | RAG chatbots, reverse image/audio search | Milvus, Pinecone, Weaviate, Qdrant |
| **5. Time Series** | Timestamp + metric + tags + numeric fields | Structured metric/tag schema | Append-only chunks, **delta-of-delta** compression | Flux, PromQL, SQL + `time_bucket` | Fast append writes; TTL expiration & downsampling | Extreme ingest speed, 10× compression, windowing | Poor for random historical updates/joins | IoT sensors, DevOps metrics, stock ticks | InfluxDB, Prometheus, TimescaleDB |
| **6. Distributed** | Sharded relational (NewSQL) or wide-column/KV | Strict (NewSQL) or flexible (NoSQL) | Consistent hashing / range shards + replicas | CQL, distributed SQL, key APIs | **CAP trade-off**: CP (Spanner) vs. AP (Cassandra) | Global scale, high availability, fault tolerance | Network latency, operational & conflict complexity | Global carts, chat, multi-region ledgers | Cassandra, Google Spanner, CockroachDB |
| **7. Unstructured** | Binary blobs + key-value metadata in flat namespace | Schema-on-read (Data Lake) | Object storage + external **inverted search index** | REST/S3 API + Spark/Trino/search engine | Extreme durability; eventual/strong read-after-write | Lowest cost/GB, infinite scale for media/raw logs | Immutable blobs, no row locking or native joins | Video/PDF archives, ML data lakes, backups | Amazon S3, Azure Blob, HDFS |

> [!TIP]
> **Convergence Trend:** Modern engines increasingly blend paradigms to reduce operational sprawl—for example, **PostgreSQL** supports relational tables alongside `JSONB` (semi-structured), `pgvector` (vector search), `TimescaleDB` (time series), and `PostGIS` (spatial)! Still, at extreme scale, dedicated engines remain valuable.

---

## 9. Worked Example: Polyglot Architecture for an AI E-Commerce & Smart-Logistics Platform

Map seven distinct platform workloads to the optimal database paradigm and explain why forcing everything into **one** database fails:

```mermaid
flowchart TD
    App["E-Commerce & Smart-Logistics Platform"]
    App --> W1["Payments & Ledger -> PostgreSQL (Relational, ACID)"]
    App --> W2["Product Catalog -> MongoDB (Document, Flexible JSON)"]
    App --> W3["Fraud Rings & Social Recs -> Neo4j (Graph, Multi-hop)"]
    App --> W4["AI Support Chatbot (RAG) -> Milvus/Pinecone (Vector, ANN)"]
    App --> W5["Truck Cold-Chain Temps -> TimescaleDB/InfluxDB (Time Series)"]
    App --> W6["Global Shopping Carts -> Cassandra (Distributed, AP/HA)"]
    App --> W7["Product Videos & PDF Invoices -> Amazon S3 + OpenSearch (Unstructured)"]
```

- **Why a pure RDBMS fails:** Recursive SQL joins stall real-time multi-hop fraud detection; polymorphic catalog items create sparse `NULL`-filled columns; B+-trees choke on high-frequency IoT telemetry writes and 1536-D vector similarity scans; gigabytes of video BLOBs blow out buffer pools and backups.
- **Why pure NoSQL / Object Storage fails:** Dropping the RDBMS sacrifices strict multi-table foreign keys and rock-solid ACID guarantees, risking double-charged credit cards, negative inventory, and orphaned payment records.

---

## 10. Common Mistakes & Misconceptions

- **Mistake 1: Confusing Semi-Structured with Unstructured Data.**
  - *Correction:* **Semi-structured** data (JSON, XML) has explicit tags/keys separating fields (machines can parse `specs.ram_gb` directly). **Unstructured** data (raw MP4 videos, JPEG images, free-form PDF scans) has no predefined field markers.
- **Mistake 2: Assuming Cosine Similarity and Euclidean Distance always rank vectors identically.**
  - *Correction:* Only if all vectors are **unit-normalized** ($\|\mathbf{v}\| = 1$). As our worked example proved, $\mathbf{v}_3 = 2\mathbf{u}$ has $\cos(\mathbf{u}, \mathbf{v}_3) = 1.0$ (perfect match!) yet $L_2(\mathbf{u}, \mathbf{v}_3) = 5.0$ (worse than unrelated $\mathbf{v}_2$!).
- **Mistake 3: Thinking Vector Databases eliminate the need for Relational DBs.**
  - *Correction:* Vector DBs answer "what looks/means *roughly* like X?" They are terrible at exact ledger balances, foreign keys, and ACID transfers.
- **Mistake 4: Claiming a distributed database can guarantee C, A, AND P simultaneously.**
  - *Correction:* During a network partition ($P$), a distributed system *cannot* stay both strongly consistent ($C$) and 100% available ($A$)—it must pick **CP** or **AP**.
- **Mistake 5: Calling any cloud folder a "Data Warehouse."**
  - *Correction:* Raw files stored schema-on-read in object storage form a **Data Lake**; cleaned, transformed, schema-on-write BI tables form a **Data Warehouse**.

---

## 11. Exam Notes

### Memorisation Checklist

- [ ] **Polyglot Persistence** definition and structured (~20%) vs. semi-/unstructured (~80%) intuition
- [ ] All 7 types: **Relational, Semi-structured, Graph, Vector, Time Series, Distributed, Unstructured** (+ representative systems for each!)
- [ ] Graph **Property Graph** components (nodes/labels, directed typed edges, properties) + **index-free adjacency**
- [ ] Vector formulas: **Cosine similarity**, **Euclidean ($L_2$) distance**, **Dot product** + **ANN** (HNSW, IVF) + **RAG** workflow
- [ ] TSDB features: timestamp + tags + fields, **delta-of-delta compression**, **downsampling/windowing**, **retention policies (TTL)**
- [ ] Distributed core concepts: **sharding** (consistent hashing ring), **replication**, **quorum** ($W + R > N$), **CAP** (CP vs. AP)
- [ ] Unstructured **Data Lake** (flat namespace object store, schema-on-read) + companion **inverted search index**

### Likely Exam Questions & Crisp Answers

1. **What is Polyglot Persistence, and why has enterprise architecture shifted toward it?**
   *Polyglot persistence* is using multiple specialized database engines within one system, matching each workload's data model, access pattern, and consistency needs to the engine designed for it. It replaces "one-size-fits-all" RDBMS designs because forcing JSON catalogs, deep graphs, embeddings, sensor streams, global carts, and raw media into one table engine causes severe performance and modeling bottlenecks.
2. **Explain how a Graph Database outperforms an RDBMS on multi-hop relationship queries.**
   Graph databases use *index-free adjacency*: each node stores direct pointers to its connected edges and neighbor nodes, so traversing each hop takes constant local work independent of total database size. In contrast, relational databases execute repeated self-joins across tables using global indexes, slowing sharply as hop depth grows.
3. **Compare Cosine Similarity and Euclidean Distance for vector search. What is ANN?**
   *Cosine similarity* measures the angle between vectors (scale-invariant, range `[-1, 1]`), while *Euclidean ($L_2$) distance* measures straight-line distance (scale-sensitive, lower is closer). *ANN (Approximate Nearest Neighbor)* algorithms such as HNSW and IVF avoid expensive $O(N \cdot d)$ brute-force scans by trading tiny recall losses for sub-second similarity search.
4. **Why are Time-Series Databases orders of magnitude more efficient than standard tables for IoT telemetry?**
   TSDBs use append-only, time-partitioned storage avoiding random B-tree updates, compress monotonically increasing timestamps tightly via delta-of-delta encoding, automate *downsampling* into window summaries, and drop expired chunks instantaneously via *retention policies (TTL)*.
5. **Under a distributed replication setup with $N = 5$ replicas, prove whether $W = 3, R = 3$ or $W = 2, R = 2$ prevents stale reads.**
   Strong overlap requires $W + R > N$. With $W = 3, R = 3$, $W + R = 6 > 5$, so by the pigeonhole principle the read quorum and write quorum must share at least one node containing the latest write. With $W = 2, R = 2$, $W + R = 4 \le 5$, so reads can hit two outdated nodes and return stale data.
6. **Differentiate between Schema-on-Write (Relational) and Schema-on-Read (Document / Data Lake).**
   *Schema-on-write* requires defining exact types and constraints upfront before accepting any data, rejecting invalid writes immediately (RDBMS). *Schema-on-read* ingests raw or flexible tagged data first and applies structural parsing only when queried or analyzed (Document stores, Data Lakes).
