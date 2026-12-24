---
title: "Managing Databases and Collections"
summary: "Creating and dropping databases and collections, CRUD operations, query and update operators, indexes and aggregation."
---

# Managing Databases and Collections

## The idea

Daily work with MongoDB is **CRUD** (create, read, update, delete) on documents, plus looking after the databases and collections that hold them.

```mermaid
flowchart LR
  C["Create: insertOne, insertMany"] --> K[("collection")]
  R["Read: find, findOne"] --> K
  U["Update: updateOne, updateMany, replaceOne"] --> K
  D["Delete: deleteOne, deleteMany"] --> K
```

## Databases and collections

| Command | Effect |
| --- | --- |
| `show dbs` | List databases that hold data |
| `use libraryDB` | Switch (creates on first write) |
| `db` | Name of the current database |
| `db.createCollection("books")` | Create explicitly, with options |
| `show collections` | List collections |
| `db.books.renameCollection("titles")` | Rename |
| `db.books.drop()` | Delete the collection |
| `db.dropDatabase()` | Delete the current database |
| `db.stats()` | Size and counts for the current database |

`admin`, `local` and `config` are system databases. Drops are immediate and cannot be undone without a backup (`mongodump`, `mongorestore`).

## Query operators

| Group | Operators |
| --- | --- |
| Comparison | `$eq`, `$ne`, `$gt`, `$gte`, `$lt`, `$lte`, `$in`, `$nin` |
| Logical | `$and`, `$or`, `$not`, `$nor` |
| Element | `$exists`, `$type` |
| Text | `$regex` |
| Array | `$all`, `$size`, `$elemMatch` |

Conditions listed in one object are combined with **AND**. Nested fields use dot notation: `{ "address.city": "Vellore" }`.

## Update operators

| Operator | Effect |
| --- | --- |
| `$set`, `$unset` | Set or remove a field |
| `$inc`, `$mul` | Add or multiply |
| `$rename` | Rename a field |
| `$push`, `$pull`, `$addToSet` | Change arrays |

The option `upsert: true` inserts a document when nothing matches.

## Worked example: library database (Lab 12, shell part)

```js
// mongosh
use libraryDB
db.books.insertMany([
  { _id: 1, title: "Eloquent JavaScript", author: "Haverbeke", year: 2018, copies: 3 },
  { _id: 2, title: "You Don't Know JS", author: "Simpson", year: 2015, copies: 1 },
  { _id: 3, title: "Node.js Design Patterns", author: "Casciaro", year: 2020, copies: 2 }
])
db.books.find({ year: { $gt: 2016 } }, { _id: 0, title: 1, year: 1 }).sort({ year: -1 })
db.books.updateOne({ _id: 2 }, { $set: { year: 2020 }, $inc: { copies: 1 } })
db.books.deleteOne({ _id: 1 })
db.books.find({}, { title: 1, year: 1, copies: 1 })
```

Results:

```text
{ acknowledged: true, insertedIds: { '0': 1, '1': 2, '2': 3 } }
[ { title: 'Node.js Design Patterns', year: 2020 }, { title: 'Eloquent JavaScript', year: 2018 } ]
{ acknowledged: true, insertedId: null, matchedCount: 1, modifiedCount: 1, upsertedCount: 0 }
{ acknowledged: true, deletedCount: 1 }
[ { _id: 2, title: "You Don't Know JS", year: 2020, copies: 2 },
  { _id: 3, title: 'Node.js Design Patterns', year: 2020, copies: 2 } ]
```

Numeric ids are used to keep the example short; normally MongoDB generates ObjectIds.

## Cursors: projection, sort, skip, limit

```js
// mongosh
db.books.find({}, { title: 1, _id: 0 }).sort({ title: 1 }).skip(10).limit(5)
```

That is page 3 with 5 per page: skip $(page - 1) \times size = 10$. The server sorts, then skips, then limits, whatever order you chain them. In a projection use `1` to include or `0` to exclude; do not mix, except for `_id`.

## Indexes

Without an index MongoDB scans every document (`COLLSCAN`). An index makes lookups fast but costs space and slows writes. `_id` is indexed automatically.

```js
// mongosh
db.books.createIndex({ author: 1, year: -1 })
db.users.createIndex({ email: 1 }, { unique: true })
db.books.find({ author: "Simpson" }).explain("executionStats")
db.books.getIndexes()
```

A **unique** index is the reliable way to prevent duplicates. For a compound index, queries can use its **leftmost prefix** (`author`, or `author` with `year`).

## Aggregation

A **pipeline** passes documents through stages.

```js
// mongosh
db.books.aggregate([
  { $match: { year: { $gte: 2015 } } },
  { $group: { _id: "$year", total: { $sum: "$copies" } } },
  { $sort: { _id: 1 } }
])
```

After the updates above, both remaining books are from 2020 with 2 copies each, so the result is `[ { _id: 2020, total: 4 } ]`.

| Stage | SQL idea |
| --- | --- |
| `$match` | `WHERE` or `HAVING` |
| `$group` | `GROUP BY` |
| `$project` | `SELECT` list |
| `$sort`, `$limit` | `ORDER BY`, `LIMIT` |
| `$lookup` | `LEFT OUTER JOIN` |

## Common mistakes

**1. Update without an operator.**

```js
// mongosh
db.books.updateOne({ _id: 2 }, { year: 2021 })            // error: needs $ operators
db.books.updateOne({ _id: 2 }, { $set: { year: 2021 } })  // correct
```

`replaceOne` is the call that swaps the whole document.

**2. Empty filter.** `db.books.deleteMany({})` removes **every** document.

**3. Repeating a key.** `{ year: { $gt: 2000 }, year: { $lt: 2010 } }` keeps only the last. Write `{ year: { $gt: 2000, $lt: 2010 } }`.

**4. Old methods** such as `insert()`, `update()` and `count()` are deprecated; use the `One`/`Many` forms and `countDocuments()`.

## Exam notes

Memorise: CRUD method names; `$set`, `$inc`, `$push`; `$gt`, `$in`, `$or`; `createIndex`; `$match` and `$group`.

**Likely questions**

1. *How do you delete a collection and a database?* `db.coll.drop()` and `db.dropDatabase()`.
2. *`updateOne` versus `replaceOne`?* Changes named fields versus replaces the whole document.
3. *What is projection?* Choosing which fields are returned.
4. *Why index?* Faster queries, at the cost of storage and write speed.
5. *What is upsert?* Update if found, otherwise insert.
