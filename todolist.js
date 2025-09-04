function formatDate() {
  return new Date().toLocaleString();
}

function createTaskElement(taskText, completed = false, createdAt = formatDate(), completedAt = null) {
  const li = document.createElement("li");

  const textDiv = document.createElement("div");
  const taskContent = document.createElement("p");
  taskContent.textContent = taskText;
  if (completed) taskContent.style.textDecoration = "line-through";

  const timestamp = document.createElement("div");
  timestamp.className = "timestamp";
  timestamp.textContent = completed ? "Completed: " + completedAt : "Added: " + createdAt;

  textDiv.appendChild(taskContent);
  textDiv.appendChild(timestamp);

  const actions = document.createElement("div");
  actions.className = "actions";

  const completeBtn = document.createElement("button");
  completeBtn.className = "complete";
  completeBtn.textContent = completed ? "Undo" : "Done";
  completeBtn.onclick = () => {
    li.remove();
    if (completed) {
      document.getElementById("pendingList").appendChild(
        createTaskElement(taskText, false, createdAt, null)
      );
    } else {
      document.getElementById("completedList").appendChild(
        createTaskElement(taskText, true, createdAt, formatDate())
      );
    }
  };

  const editBtn = document.createElement("button");
  editBtn.className = "edit";
  editBtn.textContent = "Edit";
  editBtn.onclick = () => {
    const newText = prompt("Edit task:", taskText);
    if (newText) {
      taskContent.textContent = newText;
    }
  };

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete";
  deleteBtn.textContent = "Delete";
  deleteBtn.onclick = () => li.remove();

  actions.appendChild(completeBtn);
  actions.appendChild(editBtn);
  actions.appendChild(deleteBtn);

  li.appendChild(textDiv);
  li.appendChild(actions);

  return li;
}

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value.trim();
  if (!taskText) return;

  const pendingList = document.getElementById("pendingList");
  pendingList.appendChild(createTaskElement(taskText));

  taskInput.value = "";
}
