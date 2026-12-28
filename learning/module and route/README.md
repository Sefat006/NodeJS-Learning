# Node.js CommonJS Modules & Manual Routing (`module and route`)

A beginner project showing how to **split a Node.js HTTP server into separate modules** using CommonJS (`require` / `module.exports`) and handle basic URL + HTTP method routing.

---

## Packages & Built-in Modules Used

- **`nodemon`** (`^3.1.14`, devDependency): Auto-restarts the server on file changes.
- **`http`** *(Node.js built-in)*: Creates the HTTP server (`http.createServer`).
- **`querystring`** *(Node.js built-in)*: Parses URL-encoded `POST` form data (`queryString.parse`).

---

## Fundamentals Covered & When to Use Them

| Concept / Operation | What It Does | When to Use |
| :--- | :--- | :--- |
| **`module.exports = ...`** (`useForm.js`, `userDataSubmit.js`) | Exports a function from a file so other files can import it. | To keep your server clean by separating each route's logic into its own file. |
| **`require('./useForm')`** (`root.js`) | Imports a CommonJS module from a local file. | Standard way to load local modules in CommonJS Node.js projects. |
| **Route & Method Check** (`req.url == '/submit' && req.method == 'POST'`) | Checks both the URL path and HTTP method before running a handler. | When different actions happen on different URLs or HTTP methods (`GET` vs `POST`). |
| **Streamed `POST` Body** (`req.on('data')` + `req.on('end')`) | Collects incoming request chunks into `dataBody`, joins them with `Buffer.concat()`, and parses them. | Required in raw Node.js `http` servers to read form submissions. |

---

## Project Structure

```text
module and route/
├── root.js             # Main HTTP server (port 3200) & route dispatcher
├── useForm.js          # Renders the HTML registration form (GET /)
├── userDataSubmit.js   # Parses & displays submitted form data (POST /submit)
└── package.json        # Dev dependency (nodemon)
```

---

## How to Run

```bash
node root.js
# or with nodemon:
npx nodemon root.js
```

Then visit `http://localhost:3200/` and submit the registration form.
