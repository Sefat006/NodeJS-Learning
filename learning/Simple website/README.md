# Node.js Simple Website with HTML Partials & CSS (`Simple website`)

A beginner project demonstrating how to **serve a multi-part HTML website and CSS stylesheet** using pure Node.js (`http` and `fs`) by dynamically injecting HTML partials (`{{header}}`, `{{hero}}`, `{{feature}}`) into `index.html`.

---

## Packages & Built-in Modules Used

- **`nodemon`** (`^3.1.14`, devDependency): Automatically restarts the server when you edit files.
- **`http`** *(Node.js built-in)*: Creates the HTTP server on port `3200`.
- **`fs`** *(Node.js built-in)*: Reads HTML templates (`fs.readFileSync`) and CSS (`fs.readFile`).

---

## Fundamentals Covered & When to Use Them

| Concept / Operation | What It Does | When to Use |
| :--- | :--- | :--- |
| **HTML Partials (`index.replace('{{header}}', header)`)** | Reads reusable HTML snippets (`header.html`, `hero.html`, `feature.html`) and injects them into `index.html`. | To avoid repeating common layout sections (like headers/footers) across pages before using a template engine like EJS. |
| **Serving CSS (`req.url == '/style.css'`)** | Reads `web/style.css` and sends it with `Content-Type: text/css`. | In raw Node.js servers, every asset (CSS, JS, images) must be explicitly routed and sent with the right MIME type. |
| **`try / catch` with `fs.readFileSync`** | Catches file-read errors and returns HTTP `500 Internal Server Error`. | Always wrap synchronous file reads in `try/catch` so a missing file doesn't crash the server. |

---

## Project Structure

```text
Simple website/
├── web/
│   ├── index.html    # Main HTML shell with {{header}}, {{hero}}, {{feature}}
│   ├── header.html   # Header partial
│   ├── hero.html     # Hero section partial
│   ├── feature.html  # Features section partial
│   └── style.css     # Stylesheet served at /style.css
├── website.js        # HTTP server (port 3200)
└── package.json      # Dev dependency (nodemon)
```

---

## How to Run

```bash
node website.js
# or with nodemon:
npx nodemon website.js
```

Then visit `http://localhost:3200/`.
