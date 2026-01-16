let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

const taskList = document.getElementById('taskList');
const taskForm = document.getElementById('taskForm');

window.onload = showTasks;

taskForm.onsubmit = (e) => {
    e.preventDefault();

    tasks.push({
        id: Date.now(),
        title: document.getElementById('taskTitle').value,
        description: document.getElementById('taskDesc').value,
        completed: false
    });

    updateApp();
    taskForm.reset();
};

function showTasks() {
    taskList.innerHTML = tasks.map(task => `
        <li class="${task.completed ? 'completed' : ''}">
            <div>
                <h3>${task.title}</h3>
                <p>${task.description}</p>
            </div>
            <div>
                <button onclick="toggleTask(${task.id})">${task.completed ? 'Annuler' : 'Terminer'}</button>
                <button onclick="deleteTask(${task.id})">Supprimer</button>
            </div>
        </li>
    `).join('');
}

function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) task.completed = !task.completed;
    updateApp();
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    updateApp();
}

function updateApp() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    showTasks();
}