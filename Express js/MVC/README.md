# Express.js — Serving Static Files, HTML Views & 404 Handling (`MVC`)

An Express.js project demonstrating how to **serve static assets (CSS)**, **send full HTML files** using `path.resolve()`, and **handle 404 Not Found pages** with fallback middleware.

---

## Packages & Built-in Modules Used

- **`express`** (`^5.3.0`): Web framework used for routing, static file serving (`express.static`), and middleware.
- **`nodemon`** (`^3.1.14`): Auto-restarts the server on file changes during development.
- **`path`** *(Node.js built-in)*: Safely resolves folder/file paths across operating systems (`path.resolve('view')`, `path.resolve('public')`).

---

## Fundamentals Covered & When to Use Them

| Concept / Operation | What It Does | When to Use |
| :--- | :--- | :--- |
| **`path.resolve('folder')`** | Converts a relative folder name into an absolute filesystem path. | Always use when passing paths to `res.sendFile()` or `express.static()` so it works reliably on any OS. |
| **`app.use(express.static(publicPath))`** | Serves static files (CSS, images, client JS) directly from the `public/` folder. | Whenever your HTML pages need stylesheets, images, or frontend scripts. |
| **`res.sendFile(absPath + '/home.html')`** | Sends an entire HTML file as the HTTP response. | When serving static HTML pages instead of inline strings. |
| **`app.use((req, res) => { res.status(404).sendFile(...) })`** | Catch-all middleware placed **after** all routes; runs if no route matched. | To show a custom `404` page for unknown URLs. |

---

## Project Structure

```text
MVC/
├── public/
│   └── css/
│       └── style.css # Static stylesheet served via express.static()
├── view/
│   ├── home.html     # Served at GET /
│   ├── login.html    # Served at GET /login
│   └── 404.html      # Served for any unmatched route
├── index.js          # Express app, static middleware, routes, 404 handler
└── package.json      # Dependencies & "type": "module"
```

---

## How to Run

```bash
node index.js
# or with nodemon:
npx nodemon index.js
```

Then visit:
- `http://localhost:3200/`
- `http://localhost:3200/login`
- `http://localhost:3200/anything-else` (triggers `404.html`)
