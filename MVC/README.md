# Express.js — MVC Architecture with EJS (`MVC`)

A beginner-friendly Express.js project demonstrating the **Model-View-Controller (MVC)** design pattern using **EJS** as the template engine.

---

## Packages Used

- **`express`** (`^5.3.0`): Web framework for Node.js used to set up the server, routes, and view engine.
- **`ejs`** (`^7.0.2`): Embedded JavaScript templating engine used to render dynamic HTML views (`views/user.ejs`) with server data.
- **`nodemon`** (`^3.1.14`): Automatically restarts the server when files change during development.

---

## Fundamentals Covered & When to Use Them

| Concept / Operation | What It Does | When to Use |
| :--- | :--- | :--- |
| **Model (`model/userModel.js`)** | Holds/fetches data (`userList()`). | Keep all data logic (arrays, database queries) in `model/` so routes/controllers stay clean. |
| **View (`views/user.ejs`)** | Renders the HTML UI using data passed from the controller. | When you need dynamic HTML pages (loops, conditionals, variables) instead of static `.html` files. |
| **Controller (`controller/usercontroller.js`)** | Connects Model and View: gets `userList()` and calls `res.render('user', { users: userData })`. | To handle request/response logic separately from route definitions. |
| **`app.set('view engine', 'ejs')`** | Tells Express to use EJS for rendering views from the `views/` folder. | Required once at app startup before calling `res.render()`. |
| **`res.render('user', { users })`** | Renders `views/user.ejs` and injects the `users` variable into it. | Whenever returning a dynamic template page from a controller. |

---

## Project Structure & Flow

```text
GET /users  ──►  index.js (Route)  ──►  usercontroller.js (Controller)
                                              │
                                              ├──► userModel.js (Model: gets data)
                                              └──► views/user.ejs (View: renders HTML)
```

```text
MVC/
├── controller/
│   └── usercontroller.js  # handleUsers() fetches model data & renders view
├── model/
│   └── userModel.js       # userList() returns array of user names
├── views/
│   └── user.ejs           # EJS template displaying the users list
├── index.js               # Express app, sets EJS view engine, defines /users route
└── package.json           # Dependencies (express, ejs, nodemon) & "type": "module"
```

---

## How to Run

```bash
node index.js
# or with nodemon:
npx nodemon index.js
```

Then visit `http://localhost:3200/users`.
