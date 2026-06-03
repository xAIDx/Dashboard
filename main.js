function updateClock() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');

    document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`;
}

updateClock();
setInterval(updateClock, 1000);

const addTaskButton = document.getElementById('add-task-btn');
addTaskButton.addEventListener('click', function() {
    const taskInput = document.getElementById('task-input');
    const taskText = taskInput.value.trim();
    if (taskText) {
        const taskList = document.getElementById('task-list');
        const newTask = document.createElement('div');
        newTask.textContent = taskText;
        newTask.classList.add('task-item');
        taskList.appendChild(newTask);
        taskInput.value = '';
    };
});


