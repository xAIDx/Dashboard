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

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStatus() {
  const total = document.querySelectorAll(".task-item").length;
  const done = document.querySelectorAll(
    '.task-item input[type="checkbox"]:checked',
  ).length;
  const progress = total > 0 ? Math.round((done / total) * 100) : 0;

  document.getElementById("total").textContent = total;
  document.getElementById("done").textContent = done;
  document.getElementById("progress").textContent = progress + "%";
}

function setCompletedStyle(span, isCompleted) {
  if (isCompleted) {
    span.style.textDecoration = "line-through";
    span.style.opacity = "0.5";
  } else {
    span.style.textDecoration = "none";
    span.style.opacity = "1";
  }
}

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
    saveTasks();
    updateStatus();
  });

  deleteBtn.addEventListener("click", function () {
    taskItem.remove();
    tasks = tasks.filter((t) => t.id !== task.id);
    saveTasks();
    updateStatus();
  });

  taskItem.appendChild(checkbox);
  taskItem.appendChild(taskSpan);
  taskItem.appendChild(deleteBtn);

  const taskList = document.getElementById("task-list");
  taskList.appendChild(taskItem);

  updateStatus();
}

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
    saveTasks();

    renderTask(task);

    taskInput.value = "";

    const activeBtn = document.querySelector(".active-btn");
    if (activeBtn) {
      activeBtn.click();
    }
  }
});

const savedTasks = localStorage.getItem("tasks");
if (savedTasks) {
  tasks = JSON.parse(savedTasks);
}
tasks.forEach((task) => renderTask(task));

document.querySelector(".search-bar").addEventListener("input", function () {
  const searchText = this.value.toLowerCase();

  document.querySelectorAll(".task-item").forEach(function (item) {
    const itemText = item.querySelector("span").textContent.toLowerCase();
    item.style.display = itemText.includes(searchText) ? "flex" : "none";
  });
});

function setActiveFilter(button) {
  document
    .querySelectorAll(".task-filters button")
    .forEach((btn) => btn.classList.remove("active-btn"));
  button.classList.add("active-btn");
}

function applyFilter(shouldShow) {
  document.querySelectorAll(".task-item").forEach(function (item) {
    const checkbox = item.querySelector('input[type="checkbox"]');
    item.style.display = shouldShow(checkbox) ? "flex" : "none";
  });
}

document.getElementById("filter-all").addEventListener("click", function () {
  setActiveFilter(this);
  applyFilter(() => true);
});

document.getElementById("filter-active").addEventListener("click", function () {
  setActiveFilter(this);
  applyFilter((checkbox) => !checkbox.checked);
});

document
  .getElementById("filter-completed")
  .addEventListener("click", function () {
    setActiveFilter(this);
    applyFilter((checkbox) => checkbox.checked);
  });
