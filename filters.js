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

export function initFilters() {
  document.getElementById("filter-all").addEventListener("click", function () {
    setActiveFilter(this);
    applyFilter(() => true);
  });

  document
    .getElementById("filter-active")
    .addEventListener("click", function () {
      setActiveFilter(this);
      applyFilter((checkbox) => !checkbox.checked);
    });

  document
    .getElementById("filter-completed")
    .addEventListener("click", function () {
      setActiveFilter(this);
      applyFilter((checkbox) => checkbox.checked);
    });
}
