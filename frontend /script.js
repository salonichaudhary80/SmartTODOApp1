const api = "http://localhost:8080/todos";

function loadTodos() {
    fetch(api)
        .then(res => res.json())
        .then(todos => {

            const list = document.getElementById("todoList");
            list.innerHTML = "";

            todos.forEach(todo => {

                const li = document.createElement("li");

                // LEFT SIDE - TASK INFO
                const infoDiv = document.createElement("div");
                infoDiv.className = "task-info";

                const title = document.createElement("span");
                title.innerText = todo.task;

                if (todo.completed) {
                    title.classList.add("completed");
                }

                // toggle complete
                title.onclick = () => toggleTodo(todo.id);

                // priority badge
                const priority = document.createElement("span");
                priority.className = `priority ${todo.priority}`;
                priority.innerText = todo.priority;

                // due date
                const date = document.createElement("small");
                date.innerText = `Due: ${todo.dueDate}`;

                infoDiv.appendChild(title);
                infoDiv.appendChild(priority);
                infoDiv.appendChild(date);

                // RIGHT SIDE - ACTION BUTTONS
                const actions = document.createElement("div");
                actions.className = "actions";

                const editBtn = document.createElement("button");
                editBtn.innerText = "Edit";
                editBtn.onclick = (e) => {
                    e.stopPropagation();
                    editTodo(todo);
                };

                const deleteBtn = document.createElement("button");
                deleteBtn.innerText = "Delete";
                deleteBtn.onclick = (e) => {
                    e.stopPropagation();
                    deleteTodo(todo.id);
                };

                actions.appendChild(editBtn);
                actions.appendChild(deleteBtn);

                li.appendChild(infoDiv);
                li.appendChild(actions);

                list.appendChild(li);
            });
        });
}

function addTask() {
    const task = document.getElementById("taskInput").value;
    const priority = document.getElementById("priority").value;
    const dueDate = document.getElementById("dueDate").value;

    fetch(api, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            task: task,
            completed: false,
            priority: priority,
            dueDate: dueDate
        })
    }).then(() => {
        document.getElementById("taskInput").value = "";
        loadTodos();
    });
}

function toggleTodo(id) {
    fetch(`${api}/${id}`, { method: "PUT" })
        .then(() => loadTodos());
}

function deleteTodo(id) {
    fetch(`${api}/${id}`, { method: "DELETE" })
        .then(() => loadTodos());
}

// EDIT FEATURE COMING NEXT
function editTodo(todo) {
    alert("Edit feature coming next step");
}

loadTodos();
