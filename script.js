window.onload = loadTasks;

function loadTasks(){
    let tasks = JSON.parse(localStorage.getItem("tasks"))||[];
    tasks.forEach(task=>{
        createTaskElement(task.text,task.completed);
    });
}
function addTask(){
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value.trim();

    if(taskText === ""){
        alert("Please Enter Task");
        return;
    }
    createTaskElement(taskText, false);
    saveTasks();
    taskInput.value="";
    
}
function createTaskElement(text,completed){
    let li = document.createElement("li");
    li.innerHTML =`
    <span class="${completed ? 'completed': ""}">${text}</span>
    <div class="btns">
    <button class= "compBtn" onclick="completeTask(this)">Complete</button>
     <button class="delBtn" onclick="deleteTask(this)">Delete</button>
    </div>
    `;
    document.getElementById("taskList").appendChild(li);
}
function completeTask(button){
    let task = button.parentElement.parentElement.querySelector("span");
    task.classList.toggle("completed");
    saveTasks();
}
function deleteTask(button){
    let task = button.parentElement.parentElement;
    task.remove();
    saveTasks();
}

function saveTasks(){
    let tasks = [];
    document.querySelectorAll("#taskList li").forEach(li=>{
        let text = li.querySelector("span").innerText;
        let completed = li.querySelector("span").classList.contains("completed");
        tasks.push({text,completed});
    });
    localStorage.setItem("tasks",JSON.stringify(tasks));
}