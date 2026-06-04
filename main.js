function updateClock() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');

    document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`;
}

updateClock();
setInterval(updateClock, 1000);

function updateStatus() {
            const allTasks = document.querySelectorAll('.task-item');
            const total = allTasks.length;

            const checkedBoxes = document.querySelectorAll('.task-item input[type="checkbox"]:checked');
            const done = checkedBoxes.length;

            const progress = total > 0 ? Math.round((done / total) * 100) : 0;

            document.getElementById('total').textContent = total;
            document.getElementById('done').textContent = done;
            document.getElementById('progress').textContent = progress;
        }

const addTaskButton = document.getElementById('add-task-btn');
addTaskButton.addEventListener('click', function() {
    const taskInput = document.getElementById('task-input');
    const taskText = taskInput.value.trim();
    if (taskText) {
        const taskList = document.getElementById('task-list');
        const newTask = document.createElement('div');
        const taskSpan = document.createElement('span');
        taskSpan.textContent = taskText;
        newTask.appendChild(taskSpan);
        newTask.classList.add('task-item');
        taskList.appendChild(newTask);
        taskInput.value = '';
        updateStatus();
    
        const deleteBtn = document.createElement('button');
            deleteBtn.classList.add('delete-btn');
            deleteBtn.textContent = '🗑';
            deleteBtn.style.width = '30px';
            deleteBtn.style.height = '30px';
            deleteBtn.addEventListener('click', function() {
            newTask.remove();
        });
        newTask.appendChild(deleteBtn);

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        newTask.appendChild(checkbox);
        checkbox.addEventListener('change', function() {
            if(checkbox.checked) {
                taskSpan.style.textDecoration = 'line-through';
                taskSpan.style.opacity = '0.5';
            }
            else {
                taskSpan.style.textDecoration = 'none';
                taskSpan.style.opacity = '1';
            }
            updateStatus();
        });
    };
    
});


