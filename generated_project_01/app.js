// app.js - Full Todo application logic
// This script defines the Todo model, a TodoStore for data management & persistence,
// and UI rendering & interaction handling.

// ------------------------------------------------------------
// Todo class definition
// ------------------------------------------------------------
class Todo {
  /**
   * @param {number|string} id - Unique identifier for the todo
   * @param {string} text - Todo description
   * @param {boolean} completed - Completion status (default false)
   */
  constructor(id, text, completed = false) {
    this.id = id;
    this.text = text;
    this.completed = completed;
  }

  /** Toggle the completed flag */
  toggle() {
    this.completed = !this.completed;
  }

  /** Set a new text for the todo */
  setText(newText) {
    this.text = newText;
  }
}

// ------------------------------------------------------------
// TodoStore module (IIFE) – handles CRUD, ordering, and persistence
// ------------------------------------------------------------
const TodoStore = (function () {
  const STORAGE_KEY = "colorful_todos";
  /** @type {Todo[]} */
  let todos = [];
  let nextId = 1; // simple incremental id generator

  // ----- Private helpers -----
  function _saveToStorage() {
    const plain = todos.map((t) => ({ id: t.id, text: t.text, completed: t.completed }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plain));
  }

  function _loadFromStorage() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const arr = JSON.parse(raw);
        todos = arr.map((obj) => new Todo(obj.id, obj.text, obj.completed));
        // ensure nextId continues beyond the highest existing id
        const maxId = todos.reduce((max, t) => Math.max(max, Number(t.id)), 0);
        nextId = maxId + 1;
      } catch (e) {
        console.error("Failed to parse todos from storage", e);
        todos = [];
      }
    }
  }

  // ----- Public API -----
  return {
    // Load from localStorage – called on app start
    loadFromStorage() {
      _loadFromStorage();
    },
    // Save current state to localStorage – called after any mutation
    saveToStorage() {
      _saveToStorage();
    },
    // Add a new todo with given text
    addTodo(text) {
      if (!text || typeof text !== "string") return null;
      const todo = new Todo(nextId++, text.trim());
      todos.push(todo);
      this.saveToStorage();
      return todo;
    },
    // Edit the text of an existing todo
    editTodo(id, newText) {
      const todo = todos.find((t) => t.id == id);
      if (todo && typeof newText === "string") {
        todo.setText(newText.trim());
        this.saveToStorage();
        return true;
      }
      return false;
    },
    // Delete a todo by id
    deleteTodo(id) {
      const index = todos.findIndex((t) => t.id == id);
      if (index !== -1) {
        todos.splice(index, 1);
        this.saveToStorage();
        return true;
      }
      return false;
    },
    // Toggle completion status
    toggleTodo(id) {
      const todo = todos.find((t) => t.id == id);
      if (todo) {
        todo.toggle();
        this.saveToStorage();
        return true;
      }
      return false;
    },
    // Reorder todos – move element from fromIndex to toIndex
    reorderTodos(fromIndex, toIndex) {
      if (
        fromIndex < 0 ||
        fromIndex >= todos.length ||
        toIndex < 0 ||
        toIndex >= todos.length ||
        fromIndex === toIndex
      ) {
        return false;
      }
      const [moved] = todos.splice(fromIndex, 1);
      todos.splice(toIndex, 0, moved);
      this.saveToStorage();
      return true;
    },
    // Retrieve todos based on filter: "all", "active", "completed"
    getTodos(filter = "all") {
      switch (filter) {
        case "active":
          return todos.filter((t) => !t.completed);
        case "completed":
          return todos.filter((t) => t.completed);
        case "all":
        default:
          return [...todos]; // shallow copy
      }
    },
    // Delete all completed todos
    deleteCompleted() {
      const before = todos.length;
      todos = todos.filter((t) => !t.completed);
      if (todos.length !== before) {
        this.saveToStorage();
        return true;
      }
      return false;
    },
    // Expose internal array for debugging (read‑only copy)
    _debugGetAll() {
      return [...todos];
    },
  };
})();

// ------------------------------------------------------------
// UI Rendering & Interaction
// ------------------------------------------------------------
let currentFilter = "all"; // default filter

/**
 * Render the todo list based on the supplied filter.
 * @param {string} filter - "all", "active", or "completed"
 */
function renderTodos(filter = "all") {
  currentFilter = filter; // keep track for later re‑renders
  const listEl = document.getElementById("todo-list");
  if (!listEl) return;
  // Clear existing items
  listEl.innerHTML = "";

  const todos = TodoStore.getTodos(filter);

  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.className = "todo-item";
    li.dataset.id = todo.id;
    li.draggable = true; // enable drag‑and‑drop
    // --- Drag & Drop handlers ---
    li.addEventListener("dragstart", (e) => {
      e.dataTransfer.effectAllowed = "move";
      // Store the original index
      e.dataTransfer.setData("text/plain", index.toString());
      // Add a visual cue
      li.classList.add("dragging");
    });
    li.addEventListener("dragend", () => {
      li.classList.remove("dragging");
    });
    li.addEventListener("dragover", (e) => {
      e.preventDefault(); // allow drop
      e.dataTransfer.dropEffect = "move";
    });
    li.addEventListener("drop", (e) => {
      e.preventDefault();
      const fromIdx = parseInt(e.dataTransfer.getData("text/plain"), 10);
      const toIdx = index; // target index is where we dropped
      if (fromIdx !== toIdx) {
        TodoStore.reorderTodos(fromIdx, toIdx);
        renderTodos(currentFilter);
      }
    });

    // Checkbox for completion
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.className = "todo-checkbox";
    checkbox.addEventListener("change", () => {
      TodoStore.toggleTodo(todo.id);
      renderTodos(currentFilter);
    });
    li.appendChild(checkbox);

    // Text span (editable via prompt for simplicity)
    const span = document.createElement("span");
    span.className = "todo-text";
    span.textContent = todo.text;
    if (todo.completed) span.classList.add("completed");
    li.appendChild(span);

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.className = "edit-btn";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => {
      const newText = prompt("Edit todo", todo.text);
      if (newText !== null) {
        TodoStore.editTodo(todo.id, newText);
        renderTodos(currentFilter);
      }
    });
    li.appendChild(editBtn);

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      TodoStore.deleteTodo(todo.id);
      renderTodos(currentFilter);
    });
    li.appendChild(deleteBtn);

    // Drag handle (visual only – the whole li is draggable)
    const dragHandle = document.createElement("span");
    dragHandle.className = "drag-handle";
    dragHandle.textContent = "☰"; // simple unicode handle
    li.appendChild(dragHandle);

    listEl.appendChild(li);
  });
}

// ------------------------------------------------------------
// Event wiring for input, filters, and clear‑completed button
// ------------------------------------------------------------
function setupEventListeners() {
  const addBtn = document.getElementById("add-todo-btn");
  const input = document.getElementById("new-todo-input");
  const clearBtn = document.getElementById("clear-completed-btn");
  const filterLis = document.querySelectorAll(".filters li");

  // Add Todo (button click)
  if (addBtn) {
    addBtn.addEventListener("click", () => {
      const text = input.value.trim();
      if (text) {
        TodoStore.addTodo(text);
        input.value = "";
        renderTodos(currentFilter);
      }
    });
  }

  // Add Todo (Enter key)
  if (input) {
    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        addBtn.click();
      }
    });
  }

  // Filter tabs
  filterLis.forEach((li) => {
    li.addEventListener("click", () => {
      const selected = li.dataset.filter;
      if (!selected) return;
      // Update active classes & ARIA attributes
      filterLis.forEach((other) => {
        other.classList.toggle("active", other === li);
        other.setAttribute("aria-selected", other === li ? "true" : "false");
        other.setAttribute("tabindex", other === li ? "0" : "-1");
      });
      renderTodos(selected);
    });
  });

  // Clear completed button
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      TodoStore.deleteCompleted();
      renderTodos(currentFilter);
    });
  }
}

// ------------------------------------------------------------
// Initialization on DOMContentLoaded
// ------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  TodoStore.loadFromStorage();
  setupEventListeners();
  renderTodos("all");
});

// ------------------------------------------------------------
// Export for testing (attach to window)
// ------------------------------------------------------------
window.Todo = Todo;
window.TodoStore = TodoStore;
window.renderTodos = renderTodos;
