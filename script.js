
const taskInput = document.getElementById("taskInput");
const subjectInput = document.getElementById("subjectInput");
const dateInput = document.getElementById("dateInput");
const addButton = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];

function saveTasks() {
    localStorage.setItem("studyTasks", JSON.stringify(tasks));
}

function updateDashboard() {
    document.getElementById("totalTasks").textContent = tasks.length;

    document.getElementById("completedTasks").textContent =
        tasks.filter(task => task.completed).length;
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        const title = document.createElement("span");
        title.textContent = task.name + " — " + task.subject;

        if (task.completed) {
            title.style.textDecoration = "line-through";
            title.style.color = "gray";
        }

        const deadline = document.createElement("p");
        deadline.textContent = "Deadline: " + (task.date || "Not set");

        const completeButton = document.createElement("button");
        completeButton.textContent = task.completed ? "Undo" : "Complete";

        completeButton.onclick = () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks();
        };

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.style.background = "#dc2626";
        deleteButton.style.marginLeft = "10px";

        deleteButton.onclick = () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        };

        li.appendChild(title);
        li.appendChild(deadline);
        li.appendChild(document.createElement("br"));
        li.appendChild(completeButton);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    updateDashboard();
}

addButton.addEventListener("click", () => {
    const name = taskInput.value.trim();
    const subject = subjectInput.value.trim();
    const date = dateInput.value;

    if (!name || !subject) {
        alert("Please enter both task and subject!");
        return;
    }

    tasks.push({
        name: name,
        subject: subject,
        date: date,
        completed: false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
    subjectInput.value = "";
    dateInput.value = "";
});

renderTasks();
