# 🚀 TaskFlow — Advanced Todo List Application

TaskFlow is a modern and responsive **Advanced Todo List Application** built using **HTML, CSS, and Vanilla JavaScript**.

The application provides complete task management functionality with features such as task creation, editing, deletion, filtering, searching, priorities, due dates, drag-and-drop ordering, progress tracking, dark mode, and persistent data storage using **LocalStorage**.

---

## 📌 Features

### 📝 Task Management

* Add new tasks
* Edit existing tasks
* Delete tasks
* Mark tasks as completed
* Clear all completed tasks
* Tasks remain saved after refreshing the browser

### 🎯 Task Organization

* Set task priority:

  * 🔴 High
  * 🟠 Medium
  * 🟢 Low
* Add categories:

  * Personal
  * Work
  * Study
  * Shopping
  * Health
* Add due dates
* Automatically detect overdue tasks

### 🔍 Search & Filtering

* Search tasks by title
* Search by category
* Search by priority
* Filter:

  * All Tasks
  * Active Tasks
  * Completed Tasks
* Filter tasks by priority

### 📊 Dashboard & Statistics

* Total tasks
* Pending tasks
* Completed tasks
* Overdue tasks
* Remaining task count
* Completion percentage
* Visual progress bar

### ↕️ Sorting

Tasks can be sorted by:

* Newest First
* Oldest First
* Priority
* Due Date

### 🖱️ Drag & Drop

Tasks can be reordered using drag-and-drop.

### 🌙 Dark Mode

* Light mode
* Dark mode
* Theme preference is saved using LocalStorage

### 📱 Responsive Design

The application works on:

* Desktop
* Laptop
* Tablet
* Mobile

### ⌨️ Keyboard Shortcuts

| Shortcut   | Action           |
| ---------- | ---------------- |
| `Ctrl + K` | Focus search     |
| `Esc`      | Close edit modal |

---

## 🛠️ Technologies Used

### Frontend

* HTML5
* CSS3
* JavaScript ES6+

### Browser APIs

* LocalStorage API
* Drag and Drop API
* DOM API
* Date API

### External Library

* Font Awesome — for icons

No frontend framework or backend is required.

---

## 📂 Project Structure

```text
advanced-todo/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/your-username/taskflow-todo.git
```

### 2. Open the project

```bash
cd taskflow-todo
```

### 3. Run the application

Simply open:

```text
index.html
```

in your browser.

You can also use **VS Code Live Server** for development.

---

## 💾 Data Storage

TaskFlow uses the browser's **LocalStorage API** to store tasks.

Tasks are converted into JSON before being stored:

```javascript
localStorage.setItem(
    "taskflow_tasks",
    JSON.stringify(tasks)
);
```

When the application loads, the stored JSON is converted back into a JavaScript array:

```javascript
const tasks =
    JSON.parse(
        localStorage.getItem("taskflow_tasks")
    ) || [];
```

This allows tasks to remain available even after refreshing or closing the browser.

---

## 🧠 JavaScript Concepts Demonstrated

This project demonstrates several important JavaScript concepts.

### DOM Manipulation

```javascript
document.getElementById("taskInput");
document.querySelector(".task");
document.createElement("div");
```

### Event Handling

```javascript
button.addEventListener("click", function() {
    // logic
});
```

### Array Methods

The project uses:

```javascript
map()
filter()
find()
sort()
forEach()
```

### Objects

Each task is represented as an object:

```javascript
const task = {
    id: "123",
    title: "Learn JavaScript",
    category: "Study",
    priority: "high",
    dueDate: "2026-08-10",
    completed: false,
    createdAt: Date.now()
};
```

### CRUD Operations

The application implements:

```text
Create → Add Task
Read   → Display Tasks
Update → Edit Task
Delete → Delete Task
```

### Template Literals

Dynamic HTML is generated using:

```javascript
`<div class="task">
    ${task.title}
</div>`
```

### LocalStorage

Persistent client-side data storage is implemented using:

```javascript
localStorage.setItem()
localStorage.getItem()
```

### Date Handling

The application calculates:

* Due dates
* Overdue tasks
* Today's tasks
* Tomorrow's tasks

### Drag & Drop

The HTML5 Drag and Drop API is used to reorder tasks.

---

## 📸 Application Sections

The application contains:

```text
┌──────────────────────────────────────────────┐
│                  TaskFlow                    │
├─────────────┬────────────────────────────────┤
│ Sidebar     │ Dashboard                      │
│             │                                │
│ All Tasks   │ Statistics                     │
│ Active      │ Progress                       │
│ Completed   │ Add Task                       │
│             │ Filters                        │
│ Priority    │ Task List                      │
│             │                                │
│ Dark Mode   │                                │
└─────────────┴────────────────────────────────┘
```

---

## 🔐 Security Considerations

The application runs completely on the client side.

User-entered task titles are escaped before being inserted into the page:

```javascript
function escapeHTML(value) {

    const div = document.createElement("div");

    div.textContent = value;

    return div.innerHTML;
}
```

This helps prevent user-entered HTML from being interpreted as executable markup.

---

## 🚀 Future Improvements

Possible future versions could include:

* User authentication
* Node.js + Express backend
* MongoDB database
* JWT authentication
* User-specific task lists
* Cloud synchronization
* Task reminders
* Email notifications
* Recurring tasks
* Subtasks
* Task attachments
* Calendar integration
* REST API
* AI-powered task suggestions
* PWA support
* Offline synchronization

---

## 🎯 Learning Objectives

This project was created to practice and demonstrate:

* JavaScript fundamentals
* DOM manipulation
* Event-driven programming
* Array and object manipulation
* CRUD operations
* Browser APIs
* LocalStorage
* Responsive UI development
* State management
* Search and filtering
* Sorting
* Drag-and-drop functionality

---

## 👨‍💻 Author

**Amisha**

Built as a frontend JavaScript project for learning and interview preparation.

---

## ⭐ Contributing

Contributions are welcome.

If you want to improve the project:

1. Fork the repository
2. Create a new branch

```bash
git checkout -b feature/new-feature
```

3. Make your changes
4. Commit your changes

```bash
git commit -m "Add new feature"
```

5. Push the branch

```bash
git push origin feature/new-feature
```

6. Create a Pull Request

---

## 📄 License

This project is open-source and available for educational and personal use.
