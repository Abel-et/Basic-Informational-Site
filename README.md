# My First Node.js & Express Web Server

A simple, lightweight backend web server built using **Node.js** and **Express.js**. This project serves static HTML pages (`index`, `about`, `contact-me`) and handles broken links with a custom `404` error page.

## 🚀 Features
* Built with **Express.js** for efficient routing.
* Serves static HTML files using the built-in Node.js `path` module.
* Features a custom fallback **404 Error Page** for unmatched URLs.
* Fixed configuration to run smoothly on port `3001`.

---

## 📂 Project Structure
Ensure your files are arranged exactly like this for the server to work:
```text
my-first-backend/
├── public/
│   ├── index.html
│   ├── about.html
│   ├── contact-me.html
│   └── 404.html
├── app.js
├── package.json
└── README.md
```

---

## 🛠️ Prerequisites
Before running this project, make sure you have the following installed:
* [Node.js](https://nodejs.org) (v18.x or higher recommended)
* npm (comes bundled automatically with Node.js)

---

## 💻 Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com
cd YOUR_REPOSITORY_NAME
```

### 2. Install Dependencies
Install the required packages (Express) listed in the `package.json` file:
```bash
npm install
```

### 3. Run the Server
Start the backend application using Node.js:
```bash
node app.js
```

### 4. Test the Application
Open your web browser and navigate to the following URLs:
* **Home Page:** [http://localhost:3001](http://localhost:3001)
* **About Page:** [http://localhost:3001/about](http://localhost:3001/about)
* **Contact Page:** [http://localhost:3001/contact](http://localhost:3001/contact)
* **404 Error Test:** [http://localhost:3001/anything-else](http://localhost:3001/anything-else)

---

## 📝 Code Overview
The core server file (`app.js`) handles incoming requests like this:
* `app.get('/', ...)` -> Serves `index.html`
* `app.get('/about', ...)` -> Serves `about.html`
* `app.get('/contact', ...)` -> Serves `contact-me.html`
* `app.use(...)` -> Catches all invalid links and returns `404.html` with a `404` status code.
