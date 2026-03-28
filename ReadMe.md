# 📦 SQL Extractor (Node.js)

A lightweight Node.js tool to extract:

* ✅ `CREATE TABLE` statements
* ✅ `INSERT INTO` statements

from a large `.sql` dump file and split them into separate files for easy execution in MySQL.

---

## 🚀 Features

* Supports **multi-line SQL statements**
* Removes **comments** (`--` and `/* */`)
* Extracts and separates:

  * `CREATE TABLE`
  * `INSERT INTO`
* Supports **custom input file via CLI**
* Generates clean `.sql` files for direct MySQL import

---

## 📁 Project Structure

```
.
├── extract.js
├── input.sql
├── create_tables.sql        # generated
├── insert_statements.sql    # generated
└── README.md
```

> ⚠️ `create_tables.sql` and `insert_statements.sql` are **generated files** and will appear only after running the script.

---

## ⚙️ Setup

### 1. Install Node.js

Download from: https://nodejs.org

Verify installation:

```
node -v
npm -v
```

---

## 🛠️ Usage

### ▶️ Run with default input file

```
node extract.js
```

---

### ▶️ Run with custom input file

```
node extract.js dump.sql
```

💡 If your file name contains spaces:

```
node extract.js "my file.sql"
```

---

## 📤 Output

After running the script:

* `create_tables.sql` → contains all `CREATE TABLE` statements
* `insert_statements.sql` → contains all `INSERT INTO` statements

---

## ▶️ Run in MySQL

```
mysql -u username -p database_name < create_tables.sql
mysql -u username -p database_name < insert_statements.sql
```

---

## 💡 Example

### Input (`dump.sql`)

```sql
-- users table
CREATE TABLE users (
  id INT PRIMARY KEY,
  name VARCHAR(100)
);

/* insert data */
INSERT INTO users (id, name) VALUES (1, 'John');
```

---

### Output

**create_tables.sql**

```sql
CREATE TABLE users (
  id INT PRIMARY KEY,
  name VARCHAR(100)
);
```

**insert_statements.sql**

```sql
INSERT INTO users (id, name) VALUES (1, 'John');
```

---

## ⚠️ Limitations

* Assumes all SQL statements end with `;`
* May not handle very complex SQL (procedures, triggers, etc.)

---

## 🔮 Future Improvements

* CLI flags for custom output filenames
* Filter by table name
* Handle foreign key dependencies
* Support additional SQL statement types

---

## 🤝 Contributing

Contributions are welcome! Feel free to fork and improve this project.

---

## 📄 License

MIT License
