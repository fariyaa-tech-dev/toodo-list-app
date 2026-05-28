let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function login() {
const username = document.getElementById("username").value;
const password = document.getElementById("password").value;

if(username && password){
localStorage.setItem("loggedIn", true);

```
document.getElementById("loginBox").classList.add("hidden");
document.getElementById("appBox").classList.remove("hidden");

renderTasks();
```

} else {
alert("Please enter username and password");
}
}

function logout(){
localStorage.removeItem("loggedIn");

document.getElementById("loginBox").classList.remove("hidden");
document.getElementById("appBox").classList.add("hidden");
}

function addTask(){
const title = document.getElementById("taskTitle").value;
const desc = document.getElementById("taskDesc").value;

if(title === ""){
alert("Task title required");
return;
}

const task = {
id: Date.now(),
title,
desc,
completed:false
};

tasks.push(task);

localStorage.setItem("tasks", JSON.stringify(tasks));

document.getElementById("taskTitle").value = "";
document.getElementById("taskDesc").value = "";

renderTasks();
}

function renderTasks(){

const pendingContainer = document.getElementById("pendingTasks");
const completedContainer = document.getElementById("completedTasks");

pendingContainer.innerHTML = "";
completedContainer.innerHTML = "";

tasks.forEach(task => {

```
const taskCard = document.createElement("div");
taskCard.className = task.completed ? "task-card completed" : "task-card";

taskCard.innerHTML = `
  <h3>${task.title}</h3>
  <p>${task.desc}</p>

  <div class="task-buttons">

    <button class="complete-btn"
    onclick="toggleTask(${task.id})">
    ${task.completed ? "Undo" : "Complete"}
    </button>

    <button class="edit-btn"
    onclick="editTask(${task.id})">
    Edit
    </button>

    <button class="delete-btn"
    onclick="deleteTask(${task.id})">
    Delete
    </button>

  </div>
`;

if(task.completed){
  completedContainer.appendChild(taskCard);
} else {
  pendingContainer.appendChild(taskCard);
}
```

});
}

function toggleTask(id){

tasks = tasks.map(task => {
if(task.id === id){
task.completed = !task.completed;
}
return task;
});

localStorage.setItem("tasks", JSON.stringify(tasks));

renderTasks();
}

function deleteTask(id){

tasks = tasks.filter(task => task.id !== id);

localStorage.setItem("tasks", JSON.stringify(tasks));

renderTasks();
}

function editTask(id){

const task = tasks.find(task => task.id === id);

const newTitle = prompt("Edit Title", task.title);
const newDesc = prompt("Edit Description", task.desc);

if(newTitle !== null){
task.title = newTitle;
task.desc = newDesc;
}

localStorage.setItem("tasks", JSON.stringify(tasks));

renderTasks();
}

window.onload = () => {

if(localStorage.getItem("loggedIn")){

```
document.getElementById("loginBox").classList.add("hidden");
document.getElementById("appBox").classList.remove("hidden");

renderTasks();
```

}
}
