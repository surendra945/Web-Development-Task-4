function loadTasks() {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    saved.forEach((task, index) => {
        list.innerHTML += `<li>${task} 
            <button onclick="removeTask(${index})">X</button>
        </li>`;
    });
}

function addTask() {
    const input = document.getElementById("taskInput");
    const task = input.value.trim();

    if (task === "") return;

    let saved = JSON.parse(localStorage.getItem("tasks")) || [];
    saved.push(task);
    localStorage.setItem("tasks", JSON.stringify(saved));

    input.value = "";
    loadTasks();
}

function removeTask(i) {
    let saved = JSON.parse(localStorage.getItem("tasks"));
    saved.splice(i, 1);
    localStorage.setItem("tasks", JSON.stringify(saved));
    loadTasks();
}

loadTasks();
