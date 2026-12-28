# Node.js & Express.js Learning Roadmap

A structured guide to all projects in this workspace—ordered from **core Node.js fundamentals** to **Express.js** and **MVC architecture**—so you always know which project to open when you want to see how a specific operation is written.

---

## Ordered Learning Path (Beginner → MVC)

### 1. Core Node.js (Without Any Framework)

1. **[learning/core_basic](file:///D:/Project/Nodejs%20Learning/learning/core_basic/README.md)** — *Start here for raw Node.js fundamentals*
   - Creating a basic HTTP server (`server.js`)
   - Reading & serving an HTML file (`web.js`)
   - Returning JSON data as a simple API (`simpleApi.js`)
   - Handling `GET` & `POST` form submissions and saving data to a file (`form.js`)

2. **[learning/crud operation](file:///D:/Project/Nodejs%20Learning/learning/crud%20operation/README.md)** — *File System (`fs`) CRUD*
   - Create, Read, Update (append), and Delete local files (`fsCrud.js`)
   - Reading CLI arguments (`process.argv`)

3. **[learning/module and route](file:///D:/Project/Nodejs%20Learning/learning/module%20and%20route/README.md)** — *Code splitting & manual routing*
   - Splitting code into separate files with CommonJS (`require` / `module.exports`)
   - Checking `req.url` and `req.method` (`GET` vs `POST`) across `root.js`, `useForm.js`, and `userDataSubmit.js`

4. **[learning/Simple website](file:///D:/Project/Nodejs%20Learning/learning/Simple%20website/README.md)** — *Multi-part HTML + CSS in raw Node.js*
   - Injecting HTML partials (`{{header}}`, `{{hero}}`, `{{feature}}`) into `index.html`
   - Serving a `.css` file with `Content-Type: text/css` (`website.js`)

---

### 2. Express.js Fundamentals

5. **[Express js/common](file:///D:/Project/Nodejs%20Learning/Express%20js/common/README.md)** — *Minimal Express server*
   - Bare-minimum `express()`, `app.get()`, `res.send()`, and `app.listen()` (`index.js`)

6. **[Express js/basic route](file:///D:/Project/Nodejs%20Learning/Express%20js/basic%20route/README.md)** — *Routing & ES Modules (`import`/`export`)*
   - Handling multiple routes (`/`, `/about`, `/contact`) in `server.js`
   - Using `"type": "module"` with `export default` and named `export` (`pages/about.js`, `pages/home.js`)

7. **[Express js/MVC](file:///D:/Project/Nodejs%20Learning/Express%20js/MVC/README.md)** — *Static files, HTML views & 404 handling*
   - Serving CSS/assets with `express.static()`
   - Sending full HTML files with `res.sendFile()` and `path.resolve()`
   - Catch-all `404` middleware (`index.js`)

---

### 3. Full MVC Pattern

8. **[MVC](file:///D:/Project/Nodejs%20Learning/MVC/README.md)** — *Model-View-Controller with EJS*
   - Separating data (`model/userModel.js`), logic (`controller/usercontroller.js`), and UI (`views/user.ejs`)
   - Rendering dynamic templates with `app.set('view engine', 'ejs')` and `res.render()`

---

## Quick Reference: Which Project for Which Operation?

| What You Want to Learn / Check | Open This Project |
| :--- | :--- |
| Basic Node.js HTTP server (`http.createServer`) | [learning/core_basic](file:///D:/Project/Nodejs%20Learning/learning/core_basic/server.js) |
| Returning JSON from a raw Node.js server | [learning/core_basic](file:///D:/Project/Nodejs%20Learning/learning/core_basic/simpleApi.js) |
| File CRUD (`readFileSync`, `writeFileSync`, `appendFileSync`, `unlinkSync`) | [learning/crud operation](file:///D:/Project/Nodejs%20Learning/learning/crud%20operation/fsCrud.js) |
| Handling `POST` form data in raw Node.js (`req.on('data')`, `querystring`) | [learning/core_basic](file:///D:/Project/Nodejs%20Learning/learning/core_basic/form.js) or [learning/module and route](file:///D:/Project/Nodejs%20Learning/learning/module%20and%20route/userDataSubmit.js) |
| Splitting code with CommonJS (`require` / `module.exports`) | [learning/module and route](file:///D:/Project/Nodejs%20Learning/learning/module%20and%20route/root.js) |
| Serving HTML partials & CSS in raw Node.js | [learning/Simple website](file:///D:/Project/Nodejs%20Learning/learning/Simple%20website/website.js) |
| Minimal Express.js server setup | [Express js/common](file:///D:/Project/Nodejs%20Learning/Express%20js/common/index.js) |
| Express routing + ES Modules (`import` / `export`) | [Express js/basic route](file:///D:/Project/Nodejs%20Learning/Express%20js/basic%20route/server.js) |
| Serving static CSS, HTML files (`sendFile`), & `404` page in Express | [Express js/MVC](file:///D:/Project/Nodejs%20Learning/Express%20js/MVC/index.js) |
| Full MVC architecture with EJS templates (`res.render`) | [MVC](file:///D:/Project/Nodejs%20Learning/MVC/index.js) |
