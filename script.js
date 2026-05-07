const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

function createTaskElement(taskText) {
  // Create list item
  const listItem = document.createElement("li");
  listItem.className = "task-item";

  // Create task text
  const taskSpan = document.createElement("span");
  taskSpan.className = "task-text";
  taskSpan.textContent = taskText;

  // Toggle completed state when clicking the task text
  taskSpan.addEventListener("click", () => {
    taskSpan.classList.toggle("completed");
  });

  // Create delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "Delete";

  // Remove task when clicking delete
  deleteBtn.addEventListener("click", () => {
    listItem.remove();
  });

  listItem.appendChild(taskSpan);
  listItem.appendChild(deleteBtn);

  return listItem;
}

function addTask() {
  const taskText = taskInput.value.trim();

  // Avoid adding empty tasks
  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }

  const taskElement = createTaskElement(taskText);
  taskList.appendChild(taskElement);

  // Clear input after adding
  taskInput.value = "";
  taskInput.focus();
}

// Add task when button is clicked
addTaskBtn.addEventListener("click", addTask);

// Add task when Enter key is pressed in input
taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});
