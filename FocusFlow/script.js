
// ======================================
// 1. GLOBAL TASK ARRAY
// ======================================

const taskList = [];


// ======================================
// 2. TASK CLASS
// ======================================

class Task {

    constructor(title, status = "todo", startDate = null, endDate = "") {

        this.title = title;
        this.status = status;

        this.startDate = startDate || this.getCurrentDate();
        this.endDate = endDate;
    }

    // Get current date and time
    getCurrentDate() {

        const now = new Date();

        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const day = String(now.getDate()).padStart(2, "0");

        const hours = String(now.getHours()).padStart(2, "0");
        const minutes = String(now.getMinutes()).padStart(2, "0");

        return `${year}-${month}-${day} ${hours}:${minutes}`;
    }

    // Complete task
    complete() {

        if (this.status === "todo") {
            this.status = "done";
            this.endDate = this.getCurrentDate();
        }
    }
}


// ======================================
// 3. TODO APP CLASS
// ======================================

class TodoApp {

    constructor() {

        this.taskInput = document.getElementById("taskInput");
        this.addButton = document.getElementById("addButton");
        this.taskContainer = document.getElementById("taskList");
        this.emptyMessage = document.getElementById("emptyMessage");

        this.progressBar = document.getElementById("progressBar");
        this.progressPercent = document.getElementById("progressPercent");

        this.totalTasks = document.getElementById("totalTasks");
        this.activeTasks = document.getElementById("activeTasks");
        this.completedTasks = document.getElementById("completedTasks");

        this.currentFilter = "all";

        this.loadTasks();
        this.initEvents();
        this.renderTasks();
    }


    // ==================================
    // 4. INITIALIZE EVENTS
    // ==================================

    initEvents() {

        // Add button click
        this.addButton.addEventListener("click", () => {
            this.addTask();
        });

        // Enter key
        this.taskInput.addEventListener("keydown", (event) => {

            if (event.key === "Enter") {
                this.addTask();
            }
        });

        // Task click
        this.taskContainer.addEventListener("click", (event) => {

            const taskElement = event.target.closest(".task-item");

            if (!taskElement) return;

            const index = Number(taskElement.dataset.index);

            this.completeTask(index);
        });

        // Keyboard accessibility
        this.taskContainer.addEventListener("keydown", (event) => {

            if (event.key !== "Enter" && event.key !== " ") return;

            const taskElement = event.target.closest(".task-item");

            if (!taskElement) return;

            event.preventDefault();

            const index = Number(taskElement.dataset.index);

            this.completeTask(index);
        });

        // Filters
        document.querySelectorAll(".filter-btn").forEach(button => {

            button.addEventListener("click", () => {

                this.currentFilter = button.dataset.filter;

                document.querySelectorAll(".filter-btn").forEach(btn => {
                    btn.classList.remove("active");
                });

                button.classList.add("active");

                this.renderTasks();
            });
        });
    }


    // ==================================
    // 5. ADD TASK
    // ==================================

    addTask() {

        const title = this.taskInput.value.trim();

        if (title === "") {

            this.taskInput.classList.add("is-invalid");

            this.taskInput.focus();

            return;
        }

        this.taskInput.classList.remove("is-invalid");

        // Create new Task object
        const newTask = new Task(title);

        // Add object to global array
        taskList.push(newTask);

        // Clear input
        this.taskInput.value = "";

        // Save and update interface
        this.saveTasks();
        this.renderTasks();

        this.taskInput.focus();
    }


    // ==================================
    // 6. COMPLETE TASK
    // ==================================

    completeTask(index) {

        const task = taskList[index];

        if (!task || task.status === "done") return;

        task.complete();

        this.saveTasks();
        this.renderTasks();
    }


    // ==================================
    // 7. RENDER TASKS
    // ==================================

    renderTasks() {

        this.taskContainer.innerHTML = "";

        const filteredTasks = taskList
            .map((task, index) => ({ task, index }))
            .filter(({ task }) => {

                if (this.currentFilter === "todo") {
                    return task.status === "todo";
                }

                if (this.currentFilter === "done") {
                    return task.status === "done";
                }

                return true;
            });

        this.emptyMessage.style.display =
            filteredTasks.length === 0 ? "block" : "none";

        filteredTasks.forEach(({ task, index }) => {

            const li = document.createElement("li");

            li.className = "list-group-item task-item";

            li.dataset.index = index;

            li.tabIndex = task.status === "todo" ? 0 : -1;

            li.setAttribute("role", "button");

            if (task.status === "done") {
                li.classList.add("done");
            }

            // Task content
            const content = document.createElement("div");

            content.className = "task-content";

            // Checkbox
            const check = document.createElement("div");

            check.className = "task-check";

            if (task.status === "done") {

                const icon = document.createElement("i");

                icon.className = "bi bi-check-lg";

                check.appendChild(icon);
            }

            // Text and date
            const info = document.createElement("div");

            info.className = "flex-grow-1";

            const title = document.createElement("div");

            title.className = "task-title";

            title.textContent = task.title;

            const date = document.createElement("small");

            date.className = "task-date";

            if (task.status === "done") {

                date.textContent = "Виконано: " + task.endDate;

            } else {

                date.textContent = "Створено: " + task.startDate;
            }

            info.append(title, date);

            content.append(check, info);

            li.appendChild(content);

            this.taskContainer.appendChild(li);
        });

        this.updateStats();
    }


    // ==================================
    // 8. UPDATE STATISTICS
    // ==================================

    updateStats() {

        const total = taskList.length;

        const completed = taskList.filter(
            task => task.status === "done"
        ).length;

        const active = total - completed;

        const percent = total === 0
            ? 0
            : Math.round((completed / total) * 100);

        this.totalTasks.textContent = total;

        this.activeTasks.textContent = active;

        this.completedTasks.textContent = completed;

        this.progressPercent.textContent = percent + "%";

        this.progressBar.style.width = percent + "%";

        this.progressBar.setAttribute("aria-valuenow", percent);
    }


    // ==================================
    // 9. SAVE TASKS
    // ==================================

    saveTasks() {

    localStorage.setItem(
    "todoListTasks",
    JSON.stringify(taskList)
);
    }


    // ==================================
    // 10. LOAD TASKS
    // ==================================

    loadTasks() {

        const savedTasks = localStorage.getItem("todoListTasks");

        if (!savedTasks) return;

        try {

            const parsedTasks = JSON.parse(savedTasks);

            if (!Array.isArray(parsedTasks)) return;

            parsedTasks.forEach(item => {

                if (
                    typeof item.title === "string" &&
                    ["todo", "done"].includes(item.status) &&
                    typeof item.startDate === "string" &&
                    typeof item.endDate === "string"
                ) {

                    const task = new Task(
                        item.title,
                        item.status,
                        item.startDate,
                        item.endDate
                    );

                    taskList.push(task);
                }
            });

        } catch (error) {

            console.error("Помилка завантаження завдань:", error);
        }
    }

}


// ======================================
// 11. START APPLICATION
// ======================================

const app = new TodoApp();
