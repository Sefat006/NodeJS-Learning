# Express.js — Basic Route & ES Modules (`basic route`)

A beginner-friendly Express.js project demonstrating **basic routing** and **ES Modules (`import`/`export`)** by separating page HTML into modular files.

---

## Packages Used

- **`express`** (`^5.3.0`): Fast, minimal web framework for Node.js used to create the server and handle HTTP routes (`GET /`, `/about`, `/contact`).
- **`nodemon`** (`^3.1.14`): Development tool that automatically restarts the server whenever you save changes to your code.

---

## Fundamentals Covered & When to Use Them

| Concept / Operation | What It Does | When to Use |
| :--- | :--- | :--- |
| **`"type": "module"`** in `package.json` | Enables modern ES Module syntax (`import` / `export`) instead of `require()`. | Use in modern Node.js projects for cleaner, standard JavaScript imports. |
| **`export default`** (`pages/about.js`) | Exports a single main function/value from a file. Imported without curly braces (`import about from ...`). | When a file has one primary thing to export. |
| **Named `export`** (`pages/home.js`) | Exports multiple functions/values from one file. Imported with curly braces (`import { contact, home } from ...`). | When a file groups multiple related helpers or views together. |
| **`app.get(path, handler)`** | Listens for HTTP `GET` requests on a specific URL path and runs the callback `(req, res) => {}`. | Whenever a user visits a page or fetches data from a URL. |
| **`res.send(...)`** | Sends an HTML string, text, or JSON response back to the browser and ends the request. | For quick responses, simple HTML strings, or API data. |
| **`app.listen(3200)`** | Starts the HTTP server on port `3200`. | At the end of your main server file to begin accepting requests. |

---

## Project Structure

```text
basic route/
├── pages/
│   ├── about.js      # Default export: about()
│   └── home.js       # Named exports: home(), contact()
├── package.json      # Project metadata, "type": "module", dependencies
└── server.js         # Main Express app, imports pages and defines routes
```

---

## How to Run

```bash
npm start
# or with auto-reload:
npx nodemon server.js
```

Then open in your browser:
- `http://localhost:3200/`
- `http://localhost:3200/about`
- `http://localhost:3200/contact`
