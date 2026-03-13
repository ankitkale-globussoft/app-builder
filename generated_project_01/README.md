# Todo List Application

![Screenshot Placeholder](path/to/screenshot.png)

## Brief Description

A simple, responsive Todo List web application built with **HTML**, **CSS**, and **JavaScript**.  It allows users to add, edit, delete, and reorder tasks via drag‑and‑drop.  All data is persisted in the browser's **localStorage**, so your todos survive page reloads without any backend.

---

## Tech Stack

- **HTML5** – markup and structure
- **CSS3** – styling and responsive layout
- **JavaScript (ES6+)** – application logic, DOM manipulation, and persistence

---

## Features

- Add new todo items
- Mark items as completed/incomplete
- Edit the text of an existing todo
- Delete individual todos
- Reorder todos via drag‑and‑drop
- Persist todos across sessions using `localStorage`
- Responsive design for desktop and mobile browsers

---

## Installation & Usage

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/your-repo.git
   cd your-repo
   ```
2. **Open the application**
   - Simply open `index.html` in any modern web browser (no build step, no server required).
   - Example on macOS/Linux:
     ```bash
     open index.html
     ```
   - Example on Windows:
     ```cmd
     start index.html
     ```
3. **Start managing your todos!**

---

## Architecture Overview

```
project-root/
│
├─ index.html          # Entry point – loads the UI and scripts
├─ styles.css          # Global styling and layout
├─ app.js              # Core application logic
│   ├─ Todo class      # Model representing a single todo item
│   ├─ TodoStore class # Handles collection of todos, CRUD, and localStorage I/O
│   └─ UI module       # Renders the todo list, wires up event listeners
│
└─ README.md           # Documentation (this file)
```

### File Responsibilities

- **`index.html`** – Declares the markup for the input field, the list container, and includes the stylesheet and `app.js`.
- **`styles.css`** – Provides visual styling, responsive breakpoints, and drag‑and‑drop cues.
- **`app.js`** – Contains three main parts:
  1. **`Todo` class** – Encapsulates a todo's `id`, `text`, and `completed` flag.
  2. **`TodoStore` class** – Maintains an array of `Todo` instances, offers methods such as `add`, `remove`, `update`, `toggleComplete`, `move(oldIndex, newIndex)`, and automatically syncs the array to `localStorage` after each mutation.
  3. **UI Rendering Flow** –
     - On page load, `TodoStore` loads persisted data from `localStorage`.
     - The UI module iterates over the store and creates DOM elements for each todo.
     - Event listeners are attached for adding new todos, editing text, toggling completion, deleting, and handling drag‑and‑drop events (`dragstart`, `dragover`, `drop`).
     - When a drag‑and‑drop reorder occurs, the store's `move` method updates the internal order and persists the new order.

### Persistence

All modifications call `TodoStore.save()` which serialises the todo array to JSON and writes it under a dedicated key (e.g., `"todos"`) in `localStorage`.  On initialization, `TodoStore.load()` reads this key and reconstructs `Todo` objects.

### Drag‑and‑Drop Implementation

- Each todo `<li>` element is made draggable (`draggable="true"`).
- The `dragstart` handler stores the dragged item's index in `dataTransfer`.
- The `dragover` handler prevents the default to allow dropping.
- The `drop` handler reads the source index, determines the drop target index, and invokes `TodoStore.move(source, target)`.  After the move, the UI is re‑rendered to reflect the new order.

---

## Contributing

1. Fork the repository.
2. Create a new branch for your feature or bug‑fix.
3. Ensure your changes follow the existing code style (ES6 classes, `const`/`let`, semicolons).
4. Test your changes by opening `index.html` in a browser.
5. Submit a pull request with a clear description of what was changed.

---

## License

[Insert License Here] – e.g., MIT License.

---

## Live Demo

If a live demo is hosted, provide the URL here:

[Live Demo Link](https://your-demo-url.com)
