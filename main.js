const taskList = document.getElementById("taskList");
const taskForm = document.getElementById("taskForm");

let tasks = [];

fetch("data.json")
    .then(res => res.json())
    .then(data => {
        tasks = data;
        renderTasks();
    });

function getPriorityBadge(priority) {

    if (priority === "High")
        return '<span class="text-danger fw-bold">High</span>';

    if (priority === "Medium")
        return '<span class="text-warning fw-bold">Medium</span>';

    return '<span class="text-success fw-bold">Low</span>';
}

function getStatusBadge(status) {

    let color = "secondary";

    if (status === "Done")
        color = "success";

    if (status === "In Progress")
        color = "warning";

    return `
        <span class="badge bg-${color}">
            ${status}
        </span>
    `;
}

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach(task => {

        taskList.innerHTML += `
        <div class="card mb-3 shadow-sm">

            <div class="card-body">

                <div class="row align-items-center">

                    <div class="col-md-4">
                        <small>Task</small>
                        <h5>${task.task}</h5>
                    </div>

                    <div class="col-md-2">
                        <small>Priority</small>
                        <div>
                            ${getPriorityBadge(task.priority)}
                        </div>
                    </div>

                    <div class="col-md-2">
                        ${getStatusBadge(task.status)}
                    </div>

                    <div class="col-md-2 text-center">

                        <i class="fa-solid fa-pen me-3"></i>

                        <i class="fa-solid fa-trash text-danger"
                           onclick="deleteTask(${task.id})">
                        </i>

                    </div>

                </div>

            </div>

        </div>
        `;
    });
}

taskForm.addEventListener("submit", e => {

    e.preventDefault();

    const taskName =
        document.getElementById("taskName").value;

    const priority =
        document.querySelector(
            'input[name="priority"]:checked'
        ).value;

    const newTask = {
        id: Date.now(),
        task: taskName,
        priority,
        status: "To Do"
    };

    tasks.push(newTask);

    renderTasks();

    taskForm.reset();

    bootstrap.Modal
        .getInstance(document.getElementById("taskModal"))
        .hide();
});

function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    renderTasks();
}