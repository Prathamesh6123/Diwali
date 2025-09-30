let taskList = [];

function loadTasks() {
  const saved = localStorage.getItem("tasks");
  if (saved) {
    taskList = JSON.parse(saved);
    displayTasks();
  }
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(taskList));
}

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value.trim();

  if (taskText !== "") {
    taskList.push({ text: taskText, completed: false });
    saveTasks();
    displayTasks();
    taskInput.value = "";
  }
}

function toggleTask(index) {
  taskList[index].completed = !taskList[index].completed;
  saveTasks();
  displayTasks();
}

function deleteTask(index) {
  taskList.splice(index, 1);
  saveTasks();
  displayTasks();
}

function displayTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  taskList.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    li.innerHTML = `
      <span onclick="toggleTask(${index})">${task.text}</span>
      <button onclick="deleteTask(${index})">❌</button>
    `;

    list.appendChild(li);
  });
}

loadTasks();
