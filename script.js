const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const clearAll = document.getElementById("clearAll");
const themeToggle = document.getElementById("themeToggle");
const searchInput = document.getElementById("searchInput");

document.addEventListener("DOMContentLoaded", loadTasks);

addBtn.addEventListener("click", addTask);
clearAll.addEventListener("click", clearTasks);
themeToggle.addEventListener("click", toggleTheme);
searchInput.addEventListener("input", searchTasks);

function addTask(){
const text = taskInput.value.trim();
const date = taskDate.value;

if(text === "") return;

const task = { id: Date.now(), text, date, completed:false };
createTask(task);
saveToLocal(task);

taskInput.value="";
taskDate.value="";
}

function createTask(task){
const li = document.createElement("li");
li.dataset.id = task.id;

const topDiv = document.createElement("div");
topDiv.classList.add("task-top");

const span = document.createElement("span");
span.textContent = task.text;
if(task.completed) span.classList.add("completed");

span.addEventListener("click", ()=>{
span.classList.toggle("completed");
updateStorage();
});

const actions = document.createElement("div");
actions.classList.add("task-actions");

const editBtn = document.createElement("button");
editBtn.textContent="Edit";
editBtn.onclick = ()=>{
const newText = prompt("Edit task:", task.text);
if(newText){
span.textContent=newText;
updateStorage();
}
};

const deleteBtn = document.createElement("button");
deleteBtn.textContent="Delete";
deleteBtn.onclick = ()=>{
li.remove();
updateStorage();
};

actions.appendChild(editBtn);
actions.appendChild(deleteBtn);

topDiv.appendChild(span);
topDiv.appendChild(actions);

li.appendChild(topDiv);

if(task.date){
const dateDiv = document.createElement("small");
dateDiv.textContent="📅 "+ new Date(task.date).toLocaleString();
li.appendChild(dateDiv);
}

taskList.appendChild(li);
}

function saveToLocal(task){
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
tasks.push(task);
localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks(){
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
tasks.forEach(task => createTask(task));
}

function updateStorage(){
let tasks=[];
document.querySelectorAll("#taskList li").forEach(li=>{
tasks.push({
id:li.dataset.id,
text:li.querySelector("span").textContent,
date: li.querySelector("small") ? li.querySelector("small").textContent.replace("📅 ","") : "",
completed: li.querySelector("span").classList.contains("completed")
});
});
localStorage.setItem("tasks", JSON.stringify(tasks));
}

function clearTasks(){
if(confirm("Delete all tasks?")){
localStorage.removeItem("tasks");
taskList.innerHTML="";
}
}

function toggleTheme(){
document.body.classList.toggle("dark-mode");
}

function searchTasks(){
const searchValue = searchInput.value.toLowerCase();
document.querySelectorAll("#taskList li").forEach(li=>{
const text = li.querySelector("span").textContent.toLowerCase();
li.style.display = text.includes(searchValue) ? "block" : "none";
});
}