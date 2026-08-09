

const taskForm = document.getElementById("taskForm");

const taskInput = document.getElementById("taskInput");
const categoryInput = document.getElementById("categoryInput");
const priorityInput = document.getElementById("priorityInput");
const dueDateInput = document.getElementById("dueDateInput");

const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");

const searchInput = document.getElementById("searchInput");

const sortSelect = document.getElementById("sortSelect");

const totalTasks = document.getElementById("totalTasks");
const pendingTasks = document.getElementById("pendingTasks");
const doneTasks = document.getElementById("doneTasks");
const overdueTasks = document.getElementById("overdueTasks");

const allCount = document.getElementById("allCount");
const activeCount = document.getElementById("activeCount");
const completedCount = document.getElementById("completedCount");

const remainingCount = document.getElementById("remainingCount");

const progressPercent = document.getElementById("progressPercent");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const editModal = document.getElementById("editModal");

const editForm = document.getElementById("editForm");

const editTaskId = document.getElementById("editTaskId");
const editTaskInput = document.getElementById("editTaskInput");
const editCategory = document.getElementById("editCategory");
const editPriority = document.getElementById("editPriority");
const editDueDate = document.getElementById("editDueDate");

const closeModal = document.getElementById("closeModal");

const clearCompleted = document.getElementById("clearCompleted");

const themeToggle = document.getElementById("themeToggle");

const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");

const mobileMenu = document.getElementById("mobileMenu");

const sidebar = document.querySelector(".sidebar");


/* =====================================================
   APPLICATION STATE
===================================================== */

let tasks = JSON.parse(localStorage.getItem("taskflow_tasks")) || [];

let currentFilter = "all";

let currentPriority = null;

let searchTerm = "";


/* =====================================================
   SAVE TASKS
===================================================== */

function saveTasks() {

    localStorage.setItem(
        "taskflow_tasks",
        JSON.stringify(tasks)
    );
}


/* =====================================================
   GENERATE ID
===================================================== */

function generateId() {

    return Date.now().toString() +
        Math.random().toString(36).substring(2, 9);
}


/* =====================================================
   ADD TASK
===================================================== */

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = taskInput.value.trim();

    if (!title) {
        showToast("Please enter a task");
        return;
    }


    const task = {

        id: generateId(),

        title: title,

        category: categoryInput.value,

        priority: priorityInput.value,

        dueDate: dueDateInput.value,

        completed: false,

        createdAt: Date.now()

    };


    tasks.unshift(task);

    saveTasks();

    render();

    taskForm.reset();

    priorityInput.value = "medium";

    showToast("Task added successfully");

});


/* =====================================================
   RENDER TASKS
===================================================== */

function render() {

    let filteredTasks = getFilteredTasks();

    filteredTasks = sortTasks(filteredTasks);

    taskList.innerHTML = "";


    if (filteredTasks.length === 0) {

        emptyState.style.display = "block";

    } else {

        emptyState.style.display = "none";

    }


    filteredTasks.forEach(task => {

        const taskElement = createTaskElement(task);

        taskList.appendChild(taskElement);

    });


    updateStatistics();

    updateProgress();

    updateCounts();

}


/* =====================================================
   FILTER TASKS
===================================================== */

function getFilteredTasks() {

    let result = [...tasks];


    /* MAIN FILTER */

    if (currentFilter === "active") {

        result = result.filter(task => !task.completed);

    }


    if (currentFilter === "completed") {

        result = result.filter(task => task.completed);

    }


    /* PRIORITY FILTER */

    if (currentPriority) {

        result = result.filter(
            task => task.priority === currentPriority
        );

    }


    /* SEARCH */

    if (searchTerm) {

        const search = searchTerm.toLowerCase();

        result = result.filter(task =>

            task.title.toLowerCase().includes(search) ||

            task.category.toLowerCase().includes(search) ||

            task.priority.toLowerCase().includes(search)

        );

    }


    return result;
}


/* =====================================================
   SORT TASKS
===================================================== */

function sortTasks(taskArray) {

    const sorted = [...taskArray];

    const type = sortSelect.value;


    if (type === "newest") {

        sorted.sort(
            (a, b) => b.createdAt - a.createdAt
        );

    }


    else if (type === "oldest") {

        sorted.sort(
            (a, b) => a.createdAt - b.createdAt
        );

    }


    else if (type === "priority") {

        const priorityValue = {

            high: 3,

            medium: 2,

            low: 1

        };

        sorted.sort(

            (a, b) =>

                priorityValue[b.priority] -
                priorityValue[a.priority]

        );

    }


    else if (type === "dueDate") {

        sorted.sort((a, b) => {

            if (!a.dueDate) return 1;

            if (!b.dueDate) return -1;

            return new Date(a.dueDate) -
                   new Date(b.dueDate);

        });

    }


    return sorted;
}


/* =====================================================
   CREATE TASK ELEMENT
===================================================== */

function createTaskElement(task) {

    const taskElement = document.createElement("div");

    taskElement.className =
        `task ${task.completed ? "completed" : ""}`;

    taskElement.draggable = true;

    taskElement.dataset.id = task.id;


    const dueDateInfo = getDueDateInfo(task);


    taskElement.innerHTML = `

        <div class="task-check">

            <i class="fa-solid fa-check"></i>

        </div>


        <div class="task-info">

            <div class="task-title">

                ${escapeHTML(task.title)}

            </div>


            <div class="task-meta">

                <span class="badge category-badge">

                    ${escapeHTML(task.category)}

                </span>


                <span class="badge priority-badge ${task.priority}">

                    ${capitalize(task.priority)}

                </span>


                ${
                    task.dueDate

                    ? `

                    <span class="date-badge ${dueDateInfo.overdue ? "overdue" : ""}">

                        <i class="fa-regular fa-calendar"></i>

                        ${formatDate(task.dueDate)}

                        ${dueDateInfo.label}

                    </span>

                    `

                    : ""

                }

            </div>

        </div>


        <div class="task-actions">

            <button
                class="task-action edit"
                title="Edit Task"
            >

                <i class="fa-solid fa-pen"></i>

            </button>


            <button
                class="task-action delete"
                title="Delete Task"
            >

                <i class="fa-solid fa-trash"></i>

            </button>

        </div>

    `;


    /* CHECK TASK */

    taskElement
        .querySelector(".task-check")
        .addEventListener("click", function() {

            toggleTask(task.id);

        });


    /* EDIT */

    taskElement
        .querySelector(".edit")
        .addEventListener("click", function() {

            openEditModal(task.id);

        });


    /* DELETE */

    taskElement
        .querySelector(".delete")
        .addEventListener("click", function() {

            deleteTask(task.id);

        });


    /* DRAG EVENTS */

    taskElement.addEventListener("dragstart", function() {

        taskElement.classList.add("dragging");

    });


    taskElement.addEventListener("dragend", function() {

        taskElement.classList.remove("dragging");

    });


    taskElement.addEventListener("dragover", function(event) {

        event.preventDefault();

        const draggingTask =
            document.querySelector(".dragging");

        if (!draggingTask ||
            draggingTask === taskElement) {
            return;
        }


        const rect =
            taskElement.getBoundingClientRect();

        const offset =
            event.clientY - rect.top;


        if (offset > rect.height / 2) {

            taskElement.after(draggingTask);

        } else {

            taskElement.before(draggingTask);

        }

    });


    taskElement.addEventListener("drop", function(event) {

        event.preventDefault();

        updateTaskOrder();

    });


    return taskElement;
}


/* =====================================================
   TOGGLE TASK
===================================================== */

function toggleTask(id) {

    const task = tasks.find(task => task.id === id);

    if (!task) return;


    task.completed = !task.completed;

    saveTasks();

    render();


    if (task.completed) {

        showToast("Task completed 🎉");

    } else {

        showToast("Task marked as active");

    }

}


/* =====================================================
   DELETE TASK
===================================================== */

function deleteTask(id) {

    const index = tasks.findIndex(
        task => task.id === id
    );


    if (index === -1) return;


    tasks.splice(index, 1);

    saveTasks();

    render();

    showToast("Task deleted");

}


/* =====================================================
   EDIT MODAL
===================================================== */

function openEditModal(id) {

    const task = tasks.find(
        task => task.id === id
    );


    if (!task) return;


    editTaskId.value = task.id;

    editTaskInput.value = task.title;

    editCategory.value = task.category;

    editPriority.value = task.priority;

    editDueDate.value = task.dueDate || "";


    editModal.classList.add("show");

}


closeModal.addEventListener("click", function() {

    editModal.classList.remove("show");

});


editModal.addEventListener("click", function(event) {

    if (event.target === editModal) {

        editModal.classList.remove("show");

    }

});


/* =====================================================
   SAVE EDIT
===================================================== */

editForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const id = editTaskId.value;


    const task = tasks.find(
        task => task.id === id
    );


    if (!task) return;


    const newTitle =
        editTaskInput.value.trim();


    if (!newTitle) {

        showToast("Task name cannot be empty");

        return;

    }


    task.title = newTitle;

    task.category = editCategory.value;

    task.priority = editPriority.value;

    task.dueDate = editDueDate.value;


    saveTasks();

    render();


    editModal.classList.remove("show");

    showToast("Task updated");

});


/* =====================================================
   SEARCH
===================================================== */

searchInput.addEventListener("input", function() {

    searchTerm = this.value.trim();

    render();

});


/* =====================================================
   SORT
===================================================== */

sortSelect.addEventListener("change", function() {

    render();

});


/* =====================================================
   FILTER BUTTONS
===================================================== */

document
    .querySelectorAll("[data-filter]")
    .forEach(button => {

        button.addEventListener("click", function() {

            currentFilter =
                this.dataset.filter;

            currentPriority = null;


            updateFilterButtons();

            render();

        });

    });


function updateFilterButtons() {

    document
        .querySelectorAll(".filter-btn")
        .forEach(button => {

            button.classList.toggle(

                "active",

                button.dataset.filter ===
                currentFilter

            );

        });


    document
        .querySelectorAll(".nav-item")
        .forEach(button => {

            button.classList.toggle(

                "active",

                button.dataset.filter ===
                currentFilter

            );

        });

}


/* =====================================================
   PRIORITY FILTER
===================================================== */

document
    .querySelectorAll(".priority-filter")
    .forEach(button => {

        button.addEventListener("click", function() {

            currentPriority =
                this.dataset.priority;

            currentFilter = "all";

            updateFilterButtons();

            render();

        });

    });


/* =====================================================
   STATISTICS
===================================================== */

function updateStatistics() {

    const total = tasks.length;


    const completed =
        tasks.filter(
            task => task.completed
        ).length;


    const pending =
        total - completed;


    const overdue =
        tasks.filter(
            task =>
                !task.completed &&
                isOverdue(task.dueDate)
        ).length;


    totalTasks.textContent = total;

    pendingTasks.textContent = pending;

    doneTasks.textContent = completed;

    overdueTasks.textContent = overdue;

}


/* =====================================================
   COUNTS
===================================================== */

function updateCounts() {

    const total = tasks.length;


    const completed =
        tasks.filter(
            task => task.completed
        ).length;


    const active =
        total - completed;


    allCount.textContent = total;

    activeCount.textContent = active;

    completedCount.textContent = completed;

    remainingCount.textContent = active;

}


/* =====================================================
   PROGRESS
===================================================== */

function updateProgress() {

    if (tasks.length === 0) {

        progressPercent.textContent = "0%";

        progressFill.style.width = "0%";

        progressText.textContent =
            "0% completed";

        return;

    }


    const completed =
        tasks.filter(
            task => task.completed
        ).length;


    const percentage =
        Math.round(
            (completed / tasks.length) * 100
        );


    progressPercent.textContent =
        `${percentage}%`;


    progressFill.style.width =
        `${percentage}%`;


    progressText.textContent =
        `${percentage}% completed`;

}


/* =====================================================
   DUE DATE
===================================================== */

function isOverdue(dateString) {

    if (!dateString) return false;


    const today = new Date();

    today.setHours(0, 0, 0, 0);


    const date = new Date(dateString);

    date.setHours(0, 0, 0, 0);


    return date < today;

}


function getDueDateInfo(task) {

    if (!task.dueDate) {

        return {
            overdue: false,
            label: ""
        };

    }


    const today = new Date();

    today.setHours(0, 0, 0, 0);


    const dueDate =
        new Date(task.dueDate);

    dueDate.setHours(0, 0, 0, 0);


    const difference =
        Math.round(
            (dueDate - today) /
            (1000 * 60 * 60 * 24)
        );


    if (task.completed) {

        return {
            overdue: false,
            label: ""
        };

    }


    if (difference < 0) {

        return {

            overdue: true,

            label: " • Overdue"

        };

    }


    if (difference === 0) {

        return {

            overdue: false,

            label: " • Today"

        };

    }


    if (difference === 1) {

        return {

            overdue: false,

            label: " • Tomorrow"

        };

    }


    return {

        overdue: false,

        label: ""

    };

}


/* =====================================================
   FORMAT DATE
===================================================== */

function formatDate(dateString) {

    const date = new Date(dateString);


    return date.toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short"
        }
    );

}


/* =====================================================
   CAPITALIZE
===================================================== */

function capitalize(value) {

    return value.charAt(0).toUpperCase() +
        value.slice(1);

}


/* =====================================================
   ESCAPE HTML
===================================================== */

function escapeHTML(value) {

    const div = document.createElement("div");

    div.textContent = value;

    return div.innerHTML;

}


/* =====================================================
   CLEAR COMPLETED
===================================================== */

clearCompleted.addEventListener("click", function() {

    const completedCount =
        tasks.filter(
            task => task.completed
        ).length;


    if (completedCount === 0) {

        showToast("No completed tasks");

        return;

    }


    tasks =
        tasks.filter(
            task => !task.completed
        );


    saveTasks();

    render();

    showToast(
        `${completedCount} completed tasks removed`
    );

});


/* =====================================================
   DARK MODE
===================================================== */

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark");


    const darkMode =
        document.body.classList.contains("dark");


    localStorage.setItem(
        "taskflow_dark_mode",
        darkMode
    );


    updateThemeButton();

});


function updateThemeButton() {

    const darkMode =
        document.body.classList.contains("dark");


    if (darkMode) {

        themeToggle.innerHTML = `

            <i class="fa-solid fa-sun"></i>

            <span>Light Mode</span>

        `;

    } else {

        themeToggle.innerHTML = `

            <i class="fa-solid fa-moon"></i>

            <span>Dark Mode</span>

        `;

    }

}


/* =====================================================
   LOAD THEME
===================================================== */

const savedTheme =
    localStorage.getItem(
        "taskflow_dark_mode"
    );


if (savedTheme === "true") {

    document.body.classList.add("dark");

}


updateThemeButton();


/* =====================================================
   DRAG & DROP ORDER
===================================================== */

function updateTaskOrder() {

    const taskElements =
        [...document.querySelectorAll(".task")];

    const ids =
        taskElements.map(
            element => element.dataset.id
        );


    const reorderedTasks = [];


    ids.forEach(id => {

        const task =
            tasks.find(
                task => task.id === id
            );


        if (task) {

            reorderedTasks.push(task);

        }

    });


    tasks.forEach(task => {

        if (!ids.includes(task.id)) {

            reorderedTasks.push(task);

        }

    });


    tasks = reorderedTasks;

    saveTasks();

}


/* =====================================================
   TOAST
===================================================== */

let toastTimer;


function showToast(message) {

    toastMessage.textContent = message;

    toast.classList.add("show");


    clearTimeout(toastTimer);


    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


/* =====================================================
   KEYBOARD SHORTCUT
===================================================== */

document.addEventListener("keydown", function(event) {

    /* Ctrl + K = Search */

    if (
        event.ctrlKey &&
        event.key.toLowerCase() === "k"
    ) {

        event.preventDefault();

        searchInput.focus();

    }


    /* Escape = Close modal */

    if (event.key === "Escape") {

        editModal.classList.remove("show");

    }

});


/* =====================================================
   MOBILE MENU
===================================================== */

mobileMenu.addEventListener("click", function() {

    sidebar.classList.toggle("open");

});


/* =====================================================
   INITIAL RENDER
===================================================== */

render();