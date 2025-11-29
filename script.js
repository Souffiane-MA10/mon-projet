// Load saved tasks
document.addEventListener("DOMContentLoaded", loadTasks);

function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();

    if (taskText === "") {
        alert("Veuillez entrer une tâche");
        return;
    }

    createTask(taskText);
    saveTask(taskText);

    input.value = "";
}

function createTask(text) {
    let ul = document.getElementById("taskList");
    let li = document.createElement("li");

    li.innerHTML = `
        <span onclick="toggleComplete(this)">${text}</span>
        <button onclick="deleteTask(this)">X</button>
    `;

    ul.appendChild(li);
}

function toggleComplete(element) {
    element.classList.toggle("completed");
}

function deleteTask(btn) {
    let li = btn.parentElement;
    li.remove();
}

function saveTask(text) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(text);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => createTask(task));
}
