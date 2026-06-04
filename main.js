let tasks = [];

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

function renderTasks(task) {
        const taskList = document.getElementById('task-list');
        const newTask = document.createElement('div');
        const taskSpan = document.createElement('span');
        taskSpan.textContent = task.text;
        newTask.appendChild(taskSpan);
        newTask.classList.add('task-item');
        taskList.appendChild(newTask);
        updateStatus();
    
        
        const deleteBtn = document.createElement('button');
            deleteBtn.classList.add('delete-btn');
            deleteBtn.textContent = '🗑';
            deleteBtn.addEventListener('click', function() {
            newTask.remove();
            tasks = tasks.filter(t => t.id !== task.id);
            localStorage.setItem('tasks', JSON.stringify(tasks));
            updateStatus();
        });
        newTask.appendChild(deleteBtn);

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        newTask.appendChild(checkbox);
        checkbox.addEventListener('change', function() {
            task.completed = checkbox.checked;
            if(checkbox.checked) {
                taskSpan.style.textDecoration = 'line-through';
                taskSpan.style.opacity = '0.5';
            }
            else {
                taskSpan.style.textDecoration = 'none';
                taskSpan.style.opacity = '1';
            }

        localStorage.setItem('tasks', JSON.stringify(tasks));
        updateStatus();
        
        });

        checkbox.checked = task.completed;
        if(task.completed) {
            taskSpan.style.textDecoration = 'line-through';
            taskSpan.style.opacity = '0.5';
        }
    }


const addTaskButton = document.getElementById('add-task-btn');
addTaskButton.addEventListener('click', function() {
    const taskInput = document.getElementById('task-input');
    const taskText = taskInput.value.trim();
    if (taskText) {
        const task = {
            id: Date.now(),
            text: taskText,
            completed: false
        };
        tasks.push(task);
        localStorage.setItem('tasks', JSON.stringify(tasks));
        renderTasks(task);
        taskInput.value = '';
    };
    
});


const savedTasks = localStorage.getItem('tasks');
if (savedTasks) {
    tasks = JSON.parse(savedTasks);
}
tasks.forEach(task => renderTasks(task));


document.querySelector('.search-bar').addEventListener('input', function() {
    const searchText = this.value.toLowerCase();
    const allTasks = document.querySelectorAll('.task-item');

    allTasks.forEach(function(task) {
        const taskText = task.querySelector('span').textContent.toLowerCase();
        if (taskText.includes(searchText)) {
            task.style.display = 'flex';
        } else {
            task.style.display = 'none';
        }
    });
});