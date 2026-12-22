---
title: "Data Modeling with Entity Relationship Diagrams"
summary: "Entities, attributes, relationships, cardinality and mapping to tables, using an online bookstore."
---

# Data Modeling with Entity Relationship Diagrams

## The idea in plain language

Data modeling describes what the system must **remember** and how those things relate. It is structural modeling: no processes, just things and links.

## Elements

| Element | Meaning | Bookstore example |
|---|---|---|
| Entity | A thing with its own identity and data | Customer, Book, Order |
| Attribute | A property | title, price |
| Primary key | Attribute that identifies each instance | isbn |
| Foreign key | Attribute referring to another entity's key | customerId in Order |
| Relationship | Association between entities | Customer places Order |

### Attribute kinds

- **Simple** (price) and **composite** (address: street, city, pin).
- **Single valued** and **multivalued** (phone numbers).
- **Stored** (date of birth) and **derived** (age).

### Cardinality and modality

- **Cardinality**: maximum number of instances linked: one to one, one to many, many to many.
- **Modality (participation)**: whether it is optional (zero) or mandatory (at least one).

### Crow's foot symbols

| Symbol in text | Meaning |
|---|---|
| \|\| | exactly one |
| o\| | zero or one |
| \|{ | one or more |
| o{ | zero or more |

## Steps to draw an ERD

1. List nouns from the requirements; keep those with data.
2. Find relationships (verbs).
3. Set cardinality and modality by asking both directions.
4. Add attributes and keys.
5. Break many to many links with an **associative entity**.
6. Check against every requirement.

## Worked example 1: online bookstore

**Requirements:** browse books, place orders, pay; authors and publishers manage listings; track inventory, customers and order history.

```mermaid
erDiagram
  CUSTOMER ||--o{ ORDER : places
  ORDER ||--|{ ORDERLINE : contains
  BOOK ||--o{ ORDERLINE : "appears in"
  ORDER ||--o| PAYMENT : "paid by"
  PUBLISHER ||--o{ BOOK : publishes
  AUTHOR ||--o{ BOOKAUTHOR : writes
  BOOK ||--|{ BOOKAUTHOR : "has"
  BOOK ||--|| INVENTORY : "stocked as"
```

The same model as a table, in case the diagram does not render:

| Relationship | Cardinality | Reading |
|---|---|---|
| Customer to Order | 1 to many (optional) | A customer has zero or more orders; an order has exactly one customer |
| Order to OrderLine | 1 to many (mandatory) | An order has at least one line |
| Book to OrderLine | 1 to many | A book may appear in many lines |
| Order to Payment | 1 to zero or one | An unpaid order has none |
| Publisher to Book | 1 to many | Each book has one publisher |
| Author to Book | many to many | Resolved by BookAuthor |
| Book to Inventory | 1 to 1 | Stock record per book |

### Attributes

| Entity | Key | Other attributes |
|---|---|---|
| Customer | customerId | name, email, address |
| Book | isbn | title, price, publisherId (FK) |
| Author | authorId | name |
| Publisher | publisherId | name, contact |
| BookAuthor | (isbn, authorId) | author order |
| Order | orderId | customerId (FK), date, status |
| OrderLine | (orderId, lineNo) | isbn (FK), quantity, unitPrice |
| Payment | paymentId | orderId (FK), method, amount, status |
| Inventory | isbn (FK) | quantity, reorder level |

**Why unitPrice is stored in OrderLine:** the book's price can change, but an old order must keep what was charged.

## Worked example 2: mapping rules to tables

| ERD construct | Table rule |
|---|---|
| Strong entity | One table |
| 1 to many | Foreign key on the "many" side |
| Many to many | New table with both keys |
| 1 to 1 | Foreign key on either side, preferably the optional one |
| Multivalued attribute | New table |

Applying to "a book has several categories" (multivalued): table BookCategory(isbn, category), key both columns.

Sample counts: 3 orders with 2, 1 and 4 lines give $2+1+4 = 7$ rows in OrderLine and 3 rows in Order.

## Data dictionary

A list of every data item with its definition, type and allowed values, for example `isbn: 13 digit string, identifies a book`. It keeps names consistent.

## Reading cardinality both ways

Ask two questions for every line:

| Line | Question 1 | Question 2 |
|---|---|---|
| Customer and Order | How many orders can one customer have? many, maybe zero | How many customers has one order? exactly one |
| Book and Author | How many authors per book? one or more | How many books per author? zero or more |

## Resulting SQL for the core part

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.executescript('''
create table book(isbn text primary key, title text, price int);
create table orders(order_id int primary key, customer text);
create table order_line(order_id int references orders, line_no int,
  isbn text references book, qty int, unit_price int,
  primary key(order_id, line_no));
insert into book values('A1','Algorithms',500),('B2','Databases',400);
insert into orders values(1,'Asha');
insert into order_line values(1,1,'A1',2,500),(1,2,'B2',1,400);
update book set price = 550 where isbn = 'A1';
''')
q = "select sum(qty*unit_price) from order_line where order_id=1"
print("order total:", db.execute(q).fetchone()[0])
```

Output:

```text
order total: 1400
```

The price rise does not change the old order: $2 \times 500 + 400 = 1400$.

## Common mistakes

- Making an attribute an entity (price) or an entity an attribute (author with its own data).
- Leaving many to many without the associative entity in the table design.
- Drawing processes ("Login") as entities.
- Ignoring optionality.

## Exam notes

**Memorise**

- [ ] Entity, attribute, relationship, cardinality, modality
- [ ] Mapping rules
- [ ] Associative entity

**Likely questions**

1. **Difference between cardinality and modality?**
   Cardinality is the maximum number; modality says whether participation is mandatory.
2. **How do you map many to many?**
   A junction table holding both primary keys.
3. **What is a derived attribute?**
   One computed from others, such as age from date of birth.
4. **Which entity links Book and Order?**
   OrderLine, which also holds quantity and price.
