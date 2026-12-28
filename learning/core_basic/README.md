# Node.js Core Basics (`core_basic`)

A collection of standalone scripts demonstrating **core Node.js built-in modules** (`http`, `fs`, `querystring`) without any web framework like Express.

---

## Packages & Built-in Modules Used

- **`nodemon`** (`^3.1.14`, devDependency): Automatically restarts a script when you save changes.
- **`http`** *(Node.js built-in)*: Creates an HTTP server (`http.createServer`) to listen for requests and send responses.
- **`fs`** *(Node.js built-in)*: Reads HTML files (`fs.readFile`) and writes form submissions to text files (`fs.writeFile`).
- **`querystring`** *(Node.js built-in)*: Parses URL-encoded form data (`queryString.parse`) into a JavaScript object.

---

## Fundamentals Covered & When to Use Them

| File | Concept / Operation | What It Does | When to Use |
| :--- | :--- | :--- | :--- |
| `server.js` | **`http.createServer(...).listen(4800)`** | Creates a basic HTTP server and sends an HTML string. | To understand how Node.js handles raw HTTP requests/responses. |
| `web.js` | **`fs.readFile('html/web.html', ...)`** | Reads an HTML file from disk and serves it with `Content-Type: text/html`. | When serving static HTML files using pure Node.js. |
| `simpleApi.js` | **`res.setHeader('Content-type', 'application/json')` + `JSON.stringify()`** | Returns a JSON array of users. | When building a raw JSON API without Express. |
| `form.js` | **`req.on('data')` + `req.on('end')` + `Buffer.concat()`** | Collects incoming `POST` form chunks, parses them with `querystring`, and saves them to a `.txt` file using `fs.writeFile`. | To understand how `POST` request bodies work under the hood in Node.js. |

---

## Project Structure

```text
core_basic/
├── html/
│   └── web.html      # HTML page/form served by web.js and form.js
├── form.js           # Handles GET / (form) and POST /submit (saves to file)
├── request.js        # Request handling practice
├── response.js       # Response handling practice
├── server.js         # Minimal HTTP server on port 4800
├── simpleApi.js      # JSON API server on port 5000
├── web.js            # Serves html/web.html on port 3200
└── package.json      # Dev dependency (nodemon)
```

---

## How to Run

Run any script individually with `node` or `nodemon`:

```bash
node server.js
node web.js
node simpleApi.js
node form.js
```
