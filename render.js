export function updateStatus() {
  const total = document.querySelectorAll(".task-item").length;
  const done = document.querySelectorAll(
    '.task-item input[type="checkbox"]:checked',
  ).length;
  const progress = total > 0 ? Math.round((done / total) * 100) : 0;

  document.getElementById("total").textContent = total;
  document.getElementById("done").textContent = done;
  document.getElementById("progress").textContent = progress + "%";
}

export function setCompletedStyle(span, isCompleted) {
  if (isCompleted) {
    span.style.textDecoration = "line-through";
    span.style.opacity = "0.5";
  } else {
    span.style.textDecoration = "none";
    span.style.opacity = "1";
  }
}
