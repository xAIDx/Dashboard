import { saveTasks, loadTasks } from "./storage.js";
import { updateStatus, setCompletedStyle } from "./render.js";
import { initFilters } from "./filters.js";

let tasks = [];

function updateClock() {
  const now = new Date();
  const hours = now.getHours().toString().padStart(2, "0");
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const seconds = now.getSeconds().toString().padStart(2, "0");

  document.getElementById("clock").textContent =
    `${hours}:${minutes}:${seconds}`;
}

updateClock();
setInterval(updateClock, 1000);

function renderTask(task) {
  const taskItem = document.createElement("div");
  const checkbox = document.createElement("input");
  const taskSpan = document.createElement("span");
  const deleteBtn = document.createElement("button");

  taskItem.classList.add("task-item");

  checkbox.type = "checkbox";
  checkbox.checked = task.completed;

  taskSpan.textContent = task.text;
  setCompletedStyle(taskSpan, task.completed);

  deleteBtn.classList.add("delete-btn");
  deleteBtn.textContent = "🗑";

  checkbox.addEventListener("change", function () {
    task.completed = checkbox.checked;
    setCompletedStyle(taskSpan, checkbox.checked);
    saveTasks(tasks);
    updateStatus();
  });

  deleteBtn.addEventListener("click", function () {
    taskItem.remove();
    tasks = tasks.filter((t) => t.id !== task.id);
    saveTasks(tasks);
    updateStatus();
  });

  taskItem.appendChild(checkbox);
  taskItem.appendChild(taskSpan);
  taskItem.appendChild(deleteBtn);

  const taskList = document.getElementById("task-list");
  taskList.appendChild(taskItem);

  updateStatus();
}

tasks = loadTasks();
tasks.forEach((task) => renderTask(task));

initFilters();

const addTaskButton = document.getElementById("add-task-btn");

addTaskButton.addEventListener("click", function () {
  const taskInput = document.getElementById("task-input");
  const taskText = taskInput.value.trim();

  if (taskText) {
    const task = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };

    tasks.push(task);
    saveTasks(tasks);

    renderTask(task);

    taskInput.value = "";

    const activeBtn = document.querySelector(".active-btn");
    if (activeBtn) {
      activeBtn.click();
    }
  }
});

document.querySelector(".search-bar").addEventListener("input", function () {
  const searchText = this.value.toLowerCase();

  document.querySelectorAll(".task-item").forEach(function (item) {
    const itemText = item.querySelector("span").textContent.toLowerCase();
    item.style.display = itemText.includes(searchText) ? "flex" : "none";
  });
});
