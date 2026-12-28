# Node.js File System CRUD Operations (`crud operation`)

A beginner project demonstrating **Create, Read, Update, and Delete (CRUD)** operations on local files using Node.js's built-in `fs` (File System) module.

---

## Packages & Built-in Modules Used

- **`nodemon`** (`^3.1.14`, devDependency): Automatically re-runs the script on file changes.
- **`fs`** *(Node.js built-in)*: Provides synchronous and asynchronous methods to read, write, append, and delete files.

---

## Fundamentals Covered & When to Use Them

| Operation | Method Used | What It Does | When to Use |
| :--- | :--- | :--- | :--- |
| **Create / Overwrite** | `fs.writeFileSync(path, content)` | Creates a new file or overwrites an existing file with new content. | When creating a file from scratch or replacing its entire content. |
| **Read** | `fs.readFileSync(path, "utf-8")` | Reads the file content as a UTF-8 string. | When you need to load file data before continuing (e.g., startup scripts, CLI tools). |
| **Update (Append)** | `fs.appendFileSync(path, text)` | Adds new text to the end of an existing file without erasing it. | For logs, appending records, or adding content to an existing file. |
| **Delete** | `fs.unlinkSync(path)` | Permanently removes a file from disk. | When cleaning up temporary or unwanted files. |
| **CLI Arguments** | `process.argv` | Reads command-line arguments passed when running `node fsCrud.js ...`. | When building CLI scripts that accept filenames or commands from the terminal. |

---

## Project Structure

```text
crud operation/
├── files/
│   └── apple.txt     # Sample text file used for fs CRUD operations
├── fsCrud.js         # Script demonstrating read, write, append, and unlink
└── package.json      # Dev dependency (nodemon)
```

---

## How to Run

```bash
node fsCrud.js
```
