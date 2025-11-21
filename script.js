const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const getTask = () => JSON.parse(localStorage.getItem("tasks") || "[]");
const setTask = (t) => localStorage.setItem("tasks",JSON.stringify(t));

function addTask() {

    if(taskInput.value === ""){
        alert("please enter the task");
        return;
    }

    let tasks = getTask();
    tasks.push(taskInput.value);
    setTask(tasks);

    alert("Task added successfully");
    taskInput.value= "";
    displayTasks();
}

function displayTasks(){
    let tasks = getTask();
    taskList.innerHTML = "";

    tasks.forEach((task,index) => {
        let li = document.createElement("li");
        li.innerHTML = task + `<button id = "deleteButton" onclick = "deleteTask(${index})">Delete Task </button>`
        taskList.appendChild(li);
    });

}

function deleteTask(index){
    let tasks = getTask();
    tasks.splice(index,1);
    setTask(tasks);
    displayTasks();
}

function clearAll(){
    localStorage.removeItem("tasks");
    displayTasks();
}

window.onload = displayTasks;