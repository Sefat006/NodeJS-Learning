# Express.js — Minimal Server Setup (`common`)

A minimal Express.js starter project showing the **bare-minimum setup** needed to spin up an Express server and handle a single route.

---

## Packages Used

- **`express`** (`^5.3.0`): Web framework for Node.js used to create the app (`express()`) and define routes.
- **`nodemon`** (`^3.1.14`): Automatically restarts the Node.js server when files change during development.

---

## Fundamentals Covered & When to Use Them

| Concept / Operation | What It Does | When to Use |
| :--- | :--- | :--- |
| **`const app = express()`** | Creates an Express application instance. | At the start of every Express server to configure routes and middleware. |
| **`app.get('/about', (req, res) => ...)`** | Handles HTTP `GET` requests to `/about`. | When you want to serve a page or data at a specific URL. |
| **`res.send(...)`** | Sends a response (here an HTML `<h1>` string) to the client. | To return simple HTML, text, or JSON from a route. |
| **`app.listen(3200)`** | Binds and listens for connections on port `3200`. | Required to start the server and make it reachable on `localhost:3200`. |

> [!NOTE]
> `index.js` uses `import express from "express";` (ES Module syntax). Make sure `"type": "module"` is set in `package.json` if Node.js throws a module syntax error.

---

## Project Structure

```text
common/
├── index.js          # Single-file Express server with /about route
└── package.json      # Dependencies (express, nodemon)
```

---

## How to Run

```bash
node index.js
# or with nodemon:
npx nodemon index.js
```

Then visit `http://localhost:3200/about`.
