const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const markAllBtn = document.getElementById("markAll");
const clearCompletedBtn = document.getElementById("clearCompleted");
const filter = document.getElementById("filter");
const prioritySelect = document.getElementById("priority");

// Load tasks
window.onload = () => {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks.forEach((task) =>
    createTask(task.text, task.completed, task.priority, task.date)
  );
  updateCount();
};

// Add task
addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const text = taskInput.value.trim();
  const priority = prioritySelect.value;
  if (text === "") return;

  const date = new Date().toLocaleString();
  createTask(text, false, priority, date);
  saveTasks();
  taskInput.value = "";
  updateCount();
}

function createTask(text, completed, priority, date) {
  const li = document.createElement("li");
  li.classList.add(priority);
  li.innerHTML = `
    <span>
      ${text} <small style="color:gray;">(${date})</small>
    </span>
    <span class="delete">❌</span>
  `;
  if (completed) li.classList.add("completed");

  li.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete")) return;
    li.classList.toggle("completed");
    saveTasks();
    updateCount();
  });

  li.querySelector(".delete").addEventListener("click", () => {
    if (confirm("Delete this task?")) {
      li.remove();
      saveTasks();
      updateCount();
    }
  });

  taskList.appendChild(li);
}

// Save tasks
function saveTasks() {
  const tasks = [];
  taskList.querySelectorAll("li").forEach((li) => {
    tasks.push({
      text: li.querySelector("span").childNodes[0].textContent.trim(),
      completed: li.classList.contains("completed"),
      priority: li.classList[0],
      date: li.querySelector("small").textContent.replace(/[()]/g, ""),
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update count
function updateCount() {
  const total = taskList.querySelectorAll("li").length;
  const completed = taskList.querySelectorAll("li.completed").length;
  taskCount.textContent = `${completed}/${total} Completed`;
}

// Mark all completed
markAllBtn.addEventListener("click", () => {
  taskList
    .querySelectorAll("li")
    .forEach((li) => li.classList.add("completed"));
  saveTasks();
  updateCount();
});

// Clear completed
clearCompletedBtn.addEventListener("click", () => {
  taskList.querySelectorAll("li.completed").forEach((li) => li.remove());
  saveTasks();
  updateCount();
});

// Filter tasks
filter.addEventListener("change", () => {
  const value = filter.value;
  taskList.querySelectorAll("li").forEach((li) => {
    if (value === "all") li.style.display = "flex";
    else if (value === "completed" && !li.classList.contains("completed"))
      li.style.display = "none";
    else if (value === "pending" && li.classList.contains("completed"))
      li.style.display = "none";
    else li.style.display = "flex";
  });
});


// 👉 “This is a To-Do List App sir.
// I built it using HTML, CSS and JavaScript.

// HTML-ல structure (input box, button, task list) create பண்ணினேன்.

// CSS-ல design பண்ணி UI clean-ஆ, priority colors (Low 🟢, Medium 🟡, High 🔴) add பண்ணினேன்.

// JavaScript-ல main logic handle பண்ணினேன்.

// 🔹 Features:

// User task add பண்ணலாம் with priority.

// Task-ஐ click பண்ணினா complete ஆகும்.

// Delete option இருக்கு.

// LocalStorage use பண்ணியதால refresh பண்ணினாலும் tasks save ஆகும்.

// Filter option – All / Completed / Pending tasks view பண்ணலாம்.

// Extra controls – Mark All Done & Clear Completed.

// Each taskக்கு created Date & Time save ஆகும்.

// Task count show பண்ணும் – how many completed vs total