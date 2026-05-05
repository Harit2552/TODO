const API = "http://localhost:3000/tasks"; // change if deployed

// Load tasks on page load
window.onload = fetchTasks;

// GET all tasks
async function fetchTasks() {
  const res = await fetch(API);
  const data = await res.json();

  const list = document.getElementById("taskList");
  list.innerHTML = "";

  data.forEach(task => {
    const li = document.createElement("li");

    const text = task.task || task.title; // ⚠️ handle both keys

    li.innerHTML = `
    <span class="task-text ${task.status === 'completed' ? 'done' : ''}">
        ${text}
    </span>

    <div class="actions">
        <button class="complete" onclick="toggleStatus('${task._id}', '${task.status}')">
        ${task.status === 'completed' ? 'Undo' : 'Done'}
        </button>

        <button class="delete" onclick="deleteTask('${task._id}')">
        Delete
        </button>
    </div>
    `;

    list.appendChild(li);
  });
}

async function addTask() {
  const input = document.getElementById("taskInput");
  const value = input.value;

  if (!value) return alert("Enter task");

  await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: value,   // use "title" consistently
      status: "pending"
    })
  });

  input.value = "";
  fetchTasks();
}

async function toggleStatus(id, currentStatus) {
  const newStatus = currentStatus === "completed" ? "pending" : "completed";

  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      status: newStatus
    })
  });

  fetchTasks();
}

async function deleteTask(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  fetchTasks();
}