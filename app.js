let addTask = document.getElementById("addTask");
let task = document.getElementById("task");
let list = document.getElementById("list");

let editTarget = null;

// Add or Save Task
addTask.addEventListener("click", () => {
  const taskValue = task.value.trim();
  if (taskValue === "") {
    alert("Please enter a task!");
    return;
  }

  // Save edited task
  if (addTask.innerText === "Save") {
    editTarget.querySelector("span").innerText = taskValue;
    addTask.innerText = "Add Task";
    task.value = "";
    editTarget = null;
    return;
  }

  // Create new task
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.innerText = taskValue;

  // Mark as completed on click
  span.onclick = () => span.classList.toggle("completed");

  const btnDiv = document.createElement("div");

  const editBtn = document.createElement("button");
  editBtn.innerText = "Edit";
  editBtn.className = "edit-btn";
  editBtn.onclick = () => editTask(li);

  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete ";
  deleteBtn.className = "delete-btn";
  deleteBtn.onclick = () => li.remove();

  btnDiv.appendChild(editBtn);
  btnDiv.appendChild(deleteBtn);

  li.appendChild(span);
  li.appendChild(btnDiv);

  list.appendChild(li);
  task.value = "";
});

// Edit Task
function editTask(li) {
  task.value = li.querySelector("span").innerText;
  addTask.innerText = "Save";
  editTarget = li;
}
