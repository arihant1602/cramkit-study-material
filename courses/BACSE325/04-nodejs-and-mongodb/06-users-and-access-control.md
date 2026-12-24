---
title: "MongoDB Users and Access Control"
summary: "Authentication versus authorization, roles, createUser, enabling authorization and testing permissions."
---

# MongoDB Users and Access Control

## The idea

Out of the box anyone who can reach the server can do anything. **Access control** makes users log in and limits what each may do.

| Term | Question answered |
| --- | --- |
| **Authentication** | Who are you? (username and password, checked with SCRAM by default) |
| **Authorization** | What may you do? (roles) |

MongoDB uses **role-based access control (RBAC)**: a **role** is a set of **privileges** (actions on resources), and users are given roles.

```mermaid
flowchart LR
  U["User: appUser"] --> R["Role: readWrite on studentDB"]
  R --> P["Actions: find, insert, update, remove"]
  P --> D["Resource: studentDB collections"]
```

## Built-in roles

| Role | Allows |
| --- | --- |
| `read` | Read non-system collections of one database |
| `readWrite` | Read and modify data of one database |
| `dbAdmin` | Indexes, statistics, schema tasks (not user management) |
| `userAdmin` | Manage users and roles of one database |
| `dbOwner` | `readWrite`, `dbAdmin` and `userAdmin` |
| `readAnyDatabase`, `readWriteAnyDatabase` | The same across databases |
| `userAdminAnyDatabase` | Manage users everywhere |
| `clusterAdmin` | Manage the cluster |
| `root` | Superuser |

`userAdmin` and `userAdminAnyDatabase` users can grant themselves any role, so protect those accounts like root.

The database where a user is created is its **authentication database**. You must name it when logging in (`--authenticationDatabase` or `authSource`).

## Lab 11: step by step

```mermaid
flowchart TD
  A["Start mongod without authorization"] --> B["Create the administrator in admin"]
  B --> C["Create the application user in studentDB"]
  C --> D["Set security.authorization: enabled"]
  D --> E["Restart mongod"]
  E --> F["Log in and test permissions"]
```

### 1. Create the users

```js
// mongosh
use admin
db.createUser({
  user: "siteAdmin",
  pwd: passwordPrompt(),
  roles: [ { role: "root", db: "admin" } ]
})

use studentDB
db.createUser({
  user: "appUser",
  pwd: passwordPrompt(),
  roles: [ { role: "readWrite", db: "studentDB" } ]
})
```

`passwordPrompt()` asks for the password without echoing it, so it does not stay in the shell history. Each call returns `{ ok: 1 }`.

`root` is used because the lab asks for "full privileges". In practice give an administrator only what is needed, such as `userAdminAnyDatabase`.

### 2. Enable authorization

In `mongod.conf`:

```yaml
security:
  authorization: enabled
```

```bash
sudo systemctl restart mongod
# or, without a config file:
mongod --auth --dbpath ~/mongo-data
```

While no users exist, the **localhost exception** lets a local connection create the first administrator even with authorization on.

### 3. Log in

```bash
mongosh -u siteAdmin -p --authenticationDatabase admin
mongosh -u appUser -p --authenticationDatabase studentDB
mongosh "mongodb://appUser@localhost:27017/studentDB?authSource=studentDB"
```

Or inside the shell: `use studentDB` then `db.auth("appUser", passwordPrompt())`.

### 4. Test the permissions

Logged in as `appUser`:

```js
// mongosh
use studentDB
db.students.insertOne({ name: "Asha", age: 20, course: "CSE" })   // allowed
db.students.updateOne({ name: "Asha" }, { $set: { age: 21 } })    // allowed
db.students.find()                                                // allowed
use admin
db.system.users.find()                                            // denied
use studentDB
db.dropDatabase()                                                 // denied
```

Allowed operations succeed. The denied ones fail with an error of the form:

```text
MongoServerError: not authorized on studentDB to execute command { dropDatabase: 1 }
```

(The real message lists more details after the command name, such as a session id.) Without logging in at all, `find` fails with a message saying the command **requires authentication**.

## Managing users

| Command | Effect |
| --- | --- |
| `db.getUsers()` | List users of the current database |
| `db.changeUserPassword("appUser", passwordPrompt())` | New password |
| `db.grantRolesToUser("appUser", [{ role: "read", db: "libraryDB" }])` | Add a role |
| `db.revokeRolesFromUser("appUser", [{ role: "read", db: "libraryDB" }])` | Remove a role |
| `db.dropUser("appUser")` | Delete the user |

### A custom role (least privilege)

```js
// mongosh
use studentDB
db.createRole({
  role: "studentInserter",
  privileges: [
    { resource: { db: "studentDB", collection: "students" }, actions: ["find", "insert"] }
  ],
  roles: []
})
```

A user with only this role can read and add students but not update or delete.

## Connecting from an application

```js
const uri = process.env.MONGODB_URI;
// for example mongodb://appUser:PASSWORD@localhost:27017/studentDB?authSource=studentDB
```

Keep the URI in an environment variable, never in source control. Percent-encode special characters in a password (`@` becomes `%40`). Give the application its own limited user, never `root`.

## Common mistakes

**1. Creating users but not enabling authorization.** Everyone still has full access.

**2. Wrong authentication database**, giving `Authentication failed`.

```bash
mongosh -u appUser -p                                      # looks in "admin": fails
mongosh -u appUser -p --authenticationDatabase studentDB   # correct
```

**3. Enabling authorization with no plan for the administrator**, then being locked out.

**4. Using `root` for the application.**

**5. Opening the network without TLS**, which sends data unencrypted.

## Exam notes

Memorise: authentication versus authorization; RBAC; `db.createUser` syntax; main roles; `security.authorization: enabled`.

**Likely questions**

1. *How do you enable access control?* Set `security.authorization: enabled` (or start with `--auth`) and restart.
2. *Write a command for a read/write user on `studentDB`.* `db.createUser({user, pwd, roles:[{role:"readWrite", db:"studentDB"}]})`.
3. *What is the localhost exception?* Permission to create the first user from localhost when none exist.
4. *What is an authentication database?* The database where the user was defined.
5. *State the principle of least privilege.* Give each account only the access it needs.
