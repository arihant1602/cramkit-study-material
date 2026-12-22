---
title: "JDBC CRUD Operations with MySQL"
summary: "Covers JDBC architecture, Driver Types 1–4, the 7-step lifecycle, PreparedStatement vs Statement vs SQL injection, transactions, batching, connection pooling, MySQL setup, and Indicative Experiment 16."
---

> [!NOTE]
> **Lab Syllabus Mapping:** This module corresponds to **Indicative Experiment 16** of **BACSE102 — Problem Solving using Java** (`L = 0, T = 0, P = 4, C = 2`) — **Employee Management System using Java and JDBC (`EmployeeApp.java`)**.

---

## 1. Intuition: Universal Adapter Plug for Databases

Different databases (MySQL, PostgreSQL, Oracle, SQLite) speak completely different network protocols. **JDBC (`java.sql`)** is Java's universal adapter plug: your Java code talks to standard interfaces (`Connection`, `PreparedStatement`, `ResultSet`), and a vendor **JDBC driver JAR** translates those calls into the database's native wire protocol.

```mermaid
flowchart LR
    App["Java App (EmployeeApp.java)"] --> API["JDBC API (java.sql)"]
    API --> DM["DriverManager"]
    DM --> Drv["MySQL Connector/J (Type 4 Driver)"]
    Drv --> DB["MySQL Database (company_db)"]
```

---

## 2. The Four JDBC Driver Types

| Type | Name | Architecture | Status |
| --- | --- | --- | --- |
| **Type 1** | JDBC–ODBC Bridge | Translates JDBC → ODBC → DB | Removed in Java 8 (obsolete) |
| **Type 2** | Native-API / Partly Java | Calls vendor C/C++ native libs | Platform-dependent, rare |
| **Type 3** | Network Protocol (Middleware) | Sends generic protocol to middleware server | Used in niche enterprise setups |
| **Type 4** | **Thin / Pure Java Driver** | Speaks DB wire protocol directly in Java | **Industry standard (fastest, portable!)** |

- MySQL **Connector/J** (`com.mysql.cj.jdbc.Driver`) is a **Type 4** pure-Java driver.

---

## 3. The 7-Step JDBC Lifecycle

1. **Import `java.sql.*`** (core interfaces live in the JDK standard library).
2. **Load driver** (JDBC 4.0+ auto-discovers via `ServiceLoader`; legacy code called `Class.forName("com.mysql.cj.jdbc.Driver")`, now optional!).
3. **Open connection:** `Connection conn = DriverManager.getConnection(url, user, password);`
4. **Create statement:** Prefer **`PreparedStatement`** with `?` placeholders (1-indexed!).
5. **Execute SQL:**
   - `executeQuery()` → `SELECT` (returns `ResultSet`).
   - `executeUpdate()` → `INSERT` / `UPDATE` / `DELETE` / DDL (returns affected row count `int`).
   - `execute()` → Arbitrary SQL when query type is unknown (returns `true` if first result is a `ResultSet`).
6. **Process `ResultSet` cursor:** Starts **before row 1** — call `while (rs.next())` and read columns via `rs.getInt("id")`, `rs.getString("name")`, `rs.getDouble("salary")`.
7. **Close resources:** Wrap `Connection`, `PreparedStatement`, and `ResultSet` in **`try-with-resources`** so they close in reverse order automatically!

### `Statement` vs `PreparedStatement` vs `CallableStatement`

| Interface | Use Case | SQL Injection Safe? | Performance (Repeated Calls) |
| --- | --- | --- | --- |
| `Statement` | Static DDL / one-off no-input SQL | **NO (dangerous!)** | Re-parses every call |
| **`PreparedStatement`** | Parameterized `SELECT`/`INSERT`/`UPDATE`/`DELETE` | **YES (`?` bound as data)** | Pre-compiled & cached |
| `CallableStatement` | Database stored procedures (`{call proc(?)}`) | YES (when parameterized) | Cached server-side |

---

## 4. SQL Injection, Transactions, Batching, and Pooling

### Why String Concatenation Is Vulnerable to SQL Injection

- **Vulnerable code (NEVER write this!):**
  - `"SELECT * FROM users WHERE name = '" + input + "'"`
  - If attacker enters `admin' OR '1'='1`, query becomes `WHERE name = 'admin' OR '1'='1'` — **bypassing authentication completely!**

- **Safe `PreparedStatement` fix:**
  - `SELECT * FROM users WHERE name = ?` with `ps.setString(1, input)`.
  - The driver sends SQL structure and parameter data **separately** — injected quotes are treated strictly as literal characters!

### Transactions (`ACID` Atomicity)

By default, JDBC runs in **auto-commit mode** (every statement commits immediately). For multi-step transfers (debit A, credit B):

```java
conn.setAutoCommit(false);
try {
    // execute debit & credit PreparedStatements
    conn.commit();
} catch (SQLException e) {
    conn.rollback();
    throw e;
} finally {
    conn.setAutoCommit(true);
}
```

### Batching & Connection Pooling Intuition

- **Batching (`addBatch()` / `executeBatch()`):** Sends hundreds of `INSERT`s in one network round trip instead of one round trip per row.

- **Connection pooling (e.g., `HikariCP`):** Opening a fresh TCP + TLS + DB auth connection per request is slow (~tens of ms). A pool keeps warm reusable `Connection` objects ready for production web apps.

---

## 5. MySQL Setup & Classpath Instructions

### 1. Create Database and Table (`employees`)

```sql
CREATE DATABASE IF NOT EXISTS company_db;
USE company_db;

CREATE TABLE IF NOT EXISTS employees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    department VARCHAR(50) NOT NULL,
    salary DECIMAL(12, 2) NOT NULL
);
```

### 2. Configure Credentials via Environment Variables (Never Hardcode!)

```bash
export DB_URL="jdbc:mysql://localhost:3306/company_db"
export DB_USER="root"
export DB_PASSWORD="your_mysql_password"
```

### 3. Compile and Run with MySQL Connector/J on Classpath

```bash
# Linux / macOS (colon separator)
javac EmployeeApp.java
java -cp ".:mysql-connector-j-9.x.x.jar" EmployeeApp

# Windows (semicolon separator)
java -cp ".;mysql-connector-j-9.x.x.jar" EmployeeApp
```

---

## 6. Indicative Experiment 16: Employee Management System (`EmployeeApp.java`)

### Problem Summary (`BACSE102.txt`)

Build a menu-driven JDBC + MySQL program (`EmployeeApp.java`) supporting:

1. **Add Employee** (`INSERT`)
2. **View Employees** (`SELECT`)
3. **Update Employee Salary** (`UPDATE`)
4. **Delete Employee** (`DELETE`)
5. **Exit**

> [!WARNING]
> **Verification & ambiguity note:**
> - `EmployeeApp.java` was **compile-verified cleanly with JDK 25 `javac` against `java.sql`**. Live MySQL execution was **not run** in this environment because no MySQL Connector/J `.jar` or configured `company_db` instance was available (so no fabricated database output is shown below!).
> - `BACSE102.txt` does not fix the exact `employees` column schema; adjust column names (`id`, `name`, `department`, `salary`) if your lab table differs.

### Complete `EmployeeApp.java`

```java
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.Scanner;

public class EmployeeApp {
    // Read credentials from environment variables (never hardcode real passwords!)
    private static final String URL = System.getenv().getOrDefault(
            "DB_URL", "jdbc:mysql://localhost:3306/company_db");
    private static final String USER = System.getenv().getOrDefault("DB_USER", "root");
    private static final String PASSWORD = System.getenv().getOrDefault("DB_PASSWORD", "");

    private static Connection getConnection() throws SQLException {
        return DriverManager.getConnection(URL, USER, PASSWORD);
    }

    static void addEmployee(Connection conn, String name, String dept, double salary) throws SQLException {
        String sql = "INSERT INTO employees (name, department, salary) VALUES (?, ?, ?)";
        try (PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setString(1, name);
            ps.setString(2, dept);
            ps.setDouble(3, salary);
            int rows = ps.executeUpdate();
            System.out.println(rows + " employee record added.");
        }
    }

    static void viewEmployees(Connection conn) throws SQLException {
        String sql = "SELECT id, name, department, salary FROM employees ORDER BY id";
        try (PreparedStatement ps = conn.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {
            boolean any = false;
            System.out.printf("%-5s %-20s %-15s %12s%n", "ID", "Name", "Department", "Salary");
            while (rs.next()) {
                any = true;
                System.out.printf("%-5d %-20s %-15s %12.2f%n",
                        rs.getInt("id"),
                        rs.getString("name"),
                        rs.getString("department"),
                        rs.getDouble("salary"));
            }
            if (!any) {
                System.out.println("No employee records found.");
            }
        }
    }

    static void updateSalary(Connection conn, int id, double newSalary) throws SQLException {
        String sql = "UPDATE employees SET salary = ? WHERE id = ?";
        try (PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setDouble(1, newSalary);
            ps.setInt(2, id);
            int rows = ps.executeUpdate();
            System.out.println(rows > 0 ? "Salary updated." : "Employee ID not found: " + id);
        }
    }

    static void deleteEmployee(Connection conn, int id) throws SQLException {
        String sql = "DELETE FROM employees WHERE id = ?";
        try (PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setInt(1, id);
            int rows = ps.executeUpdate();
            System.out.println(rows > 0 ? "Employee deleted." : "Employee ID not found: " + id);
        }
    }

    public static void main(String[] args) {
        try (Scanner sc = new Scanner(System.in);
             Connection conn = getConnection()) {

            boolean running = true;
            while (running) {
                System.out.println("\n1. Add Employee");
                System.out.println("2. View Employees");
                System.out.println("3. Update Employee Salary");
                System.out.println("4. Delete Employee");
                System.out.println("5. Exit");
                System.out.print("Enter choice: ");

                int choice = Integer.parseInt(sc.nextLine().trim());
                switch (choice) {
                    case 1 -> {
                        System.out.print("Name: ");
                        String name = sc.nextLine().trim();
                        System.out.print("Department: ");
                        String dept = sc.nextLine().trim();
                        System.out.print("Salary: ");
                        double salary = Double.parseDouble(sc.nextLine().trim());
                        addEmployee(conn, name, dept, salary);
                    }
                    case 2 -> viewEmployees(conn);
                    case 3 -> {
                        System.out.print("Employee ID: ");
                        int id = Integer.parseInt(sc.nextLine().trim());
                        System.out.print("New Salary: ");
                        double newSalary = Double.parseDouble(sc.nextLine().trim());
                        updateSalary(conn, id, newSalary);
                    }
                    case 4 -> {
                        System.out.print("Employee ID: ");
                        int id = Integer.parseInt(sc.nextLine().trim());
                        deleteEmployee(conn, id);
                    }
                    case 5 -> {
                        running = false;
                        System.out.println("Exiting Employee Management System.");
                    }
                    default -> System.out.println("Invalid choice. Enter 1 to 5.");
                }
            }
        } catch (SQLException e) {
            System.out.println("Database error: " + e.getMessage());
        } catch (NumberFormatException e) {
            System.out.println("Invalid number format: " + e.getMessage());
        }
    }
}
```

### Line-by-Line Highlights

- **1-based parameter indices (`ps.setString(1, name)`):** Unlike Java arrays (0-based), JDBC `?` placeholders and column indices start at **`1`**!

- **`executeUpdate()` returns row count:** Checking `rows > 0` detects nonexistent employee IDs cleanly on `UPDATE` and `DELETE`.

- **Enhanced `switch` menu (`->`):** Zero accidental fall-through between menu cases.

- **`Integer.parseInt(sc.nextLine().trim())`:** Prevents leftover `\n` bugs when reading names right after menu numbers.

---

## 7. Common Mistakes and Misconceptions

- **Using 0-based index for `PreparedStatement` parameters (`ps.setString(0, name)`):**
  - Throws **`SQLException`** — JDBC placeholders start at **`1`**, not `0`!

- **Forgetting `rs.next()` before reading `ResultSet` columns:**
  - Cursor starts *before row 1*! Calling `rs.getInt("id")` immediately throws `SQLException`.

- **Calling `executeQuery()` on `INSERT`/`UPDATE`/`DELETE` (or `executeUpdate()` on `SELECT`):**
  - Wrong method throws `SQLException` at runtime.

- **Missing Connector/J JAR on runtime classpath (`-cp`):**
  - Throws `SQLException: No suitable driver found for jdbc:mysql://localhost:3306/company_db`!

- **Concatenating user strings into SQL queries:**
  - Exposes the app to SQL injection. Always use **`PreparedStatement`** with `?`.

- **Hardcoding database passwords in source files:**
  - Never commit passwords to Git; read from environment variables (`System.getenv`).

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] JDBC architecture: App → JDBC API (`java.sql`) → `DriverManager` → Type 4 Driver → DB.
- [ ] **Type 4** (pure Java thin driver) is the modern standard; Type 1 (JDBC–ODBC bridge) was removed in Java 8.
- [ ] `executeQuery()` (`SELECT` → `ResultSet`), `executeUpdate()` (`INSERT`/`UPDATE`/`DELETE` → `int` row count), `execute()` (boolean).
- [ ] `PreparedStatement` prevents **SQL injection** and pre-compiles queries; parameter indices are **1-based**!
- [ ] `ResultSet` starts **before row 1** — always advance with `while (rs.next())`.
- [ ] Transactions: `conn.setAutoCommit(false)` → `commit()` / `rollback()`.
- [ ] Close `Connection`, `PreparedStatement`, and `ResultSet` with **`try-with-resources`**.

### Likely Exam Questions & Crisp Short Answers

*(Representative practice questions derived from syllabus concepts; not drawn from real past papers.)*

1. **Q: Differentiate between `executeQuery()`, `executeUpdate()`, and `execute()`.**
   **A:** `executeQuery()` runs `SELECT` statements returning a `ResultSet`. `executeUpdate()` runs DML/DDL (`INSERT`, `UPDATE`, `DELETE`) returning affected row count (`int`). `execute()` handles arbitrary SQL returning `true` if a `ResultSet` is produced.

2. **Q: Why should `PreparedStatement` always be preferred over `Statement` with string concatenation?**
   **A:** `PreparedStatement` binds user input separately via `?` placeholders, preventing **SQL injection** attacks, handling escaping automatically, and allowing the DB to cache the compiled execution plan.

3. **Q: Why is the Type 4 JDBC driver preferred over Types 1–3?**
   **A:** Type 4 is a pure-Java thin driver that speaks the database's native network protocol directly — requiring no ODBC bridge (Type 1), no OS-native client libraries (Type 2), and no extra middleware server (Type 3).

4. **Q: How are atomic multi-statement transactions implemented in JDBC?**
   **A:** Disable auto-commit with `conn.setAutoCommit(false);`, run all statements, call `conn.commit();` if all succeed, and call `conn.rollback();` inside `catch (SQLException)` if any step fails.

5. **Q: What happens if you call `ps.setString(0, "Ana")` or forget `rs.next()` before `rs.getString("name")`?**
   **A:** Both throw `SQLException`: JDBC parameter indices are **1-based** (starting at `1`), and a `ResultSet` cursor starts **before the first row**.
