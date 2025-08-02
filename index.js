// Accessing elements of the dom
let tasksContainer = document.querySelector("#my-tasks");
let addTaskInput = document.querySelector(".add-task");
let taskContsContainer = document.createElement("div");

// creating element to show the tasks
function createTasksContainer(obj) {
  let taskCont = document.createElement("div");
  taskCont.style.backgroundColor = "white";
  taskCont.style.padding = "15px";
  taskCont.style.display = "flex";
  taskCont.style.justifyContent = "space-between";
  taskCont.style.alignItems = "center";
  taskCont.style.width = "97%";
  taskCont.style.height = "10vh";
  taskCont.style.marginBottom = "5px";
  taskCont.style.boxShadow = "0 5px 5px rgba(0, 0, 0, 0.1)";
  taskContsContainer.style.cssText = `
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin: 10px auto; 
    padding: 2px;
    backgroudn-color: #eeeded;
    width: 100%;
  `;
  const taskContContent = document.createElement("div");
  const taskContText = document.createElement("h3");
  taskContText.textContent = obj.title;
  taskContContent.appendChild(taskContText);
  const taskContDate = document.createElement("div");
  taskContDate.innerHTML = `<p style="color: #9e9e9e; font-size: 14px;">${obj.date}</p>
<svg xmlns="http://www.w3.org/2000/svg"  width="15" viewBox="0 0 640 640">
    <!--!Font Awesome Free v7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.-->
    <path fill="#393939ff"
        d="M224 64C206.3 64 192 78.3 192 96L192 128L160 128C124.7 128 96 156.7 96 192L96 240L544 240L544 192C544 156.7 515.3 128 480 128L448 128L448 96C448 78.3 433.7 64 416 64C398.3 64 384 78.3 384 96L384 128L256 128L256 96C256 78.3 241.7 64 224 64zM96 288L96 480C96 515.3 124.7 544 160 544L480 544C515.3 544 544 515.3 544 480L544 288L96 288z" />
    </svg>`;
  taskContDate.style.cssText = `
    display: flex;
    align-items: center
    justify-content: center;`;
  taskContContent.appendChild(taskContDate);
  taskContContent.style.cssText = `
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;`;
  const taskContFunction = document.createElement("div");
  // Update Task
  const taskContUpdateDiv = document.createElement("div");
  taskContUpdateDiv.addEventListener("click", () => {
    let newTitle = prompt("Enter the new task name:");
    if (!newTitle) {
      newTitle = "null";
      obj.title = newTitle;
      localStorage.setItem("tasks", JSON.stringify(arrOfTasks));
      taskContText.textContent = obj.title;
    } else {
      obj.title = newTitle;
      localStorage.setItem("tasks", JSON.stringify(arrOfTasks));
      taskContText.textContent = obj.title;
    }
  });
  // Delete Task
  const taskContDeleteDiv = document.createElement("div");
  taskContDeleteDiv.addEventListener("click", () => {
    alert("Are you sure you want to delete this task?");
    deleteTask(obj.id);
    taskContsContainer.removeChild(taskCont);
  });
  // Checked or Not Task
  const taskContCheckedOrNotDiv = document.createElement("div");
  taskContCheckedOrNotDiv.addEventListener("click", () => {
    obj.isChecked = !obj.isChecked;
    localStorage.setItem("tasks", JSON.stringify(arrOfTasks));
    if (obj.isChecked) {
      taskCont.style.backgroundColor = "#c8e6c9";
      taskContCheckedOrNotDiv.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width="20">
    <!--!Font Awesome Free v7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.-->
    <path fill="#ffffff"
        d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z" />
    </svg>`; // greenish background for completed task
      taskContCheckedOrNotDiv.style.backgroundColor = "#8243a0ff"; // green background for completed task
    } else {
      taskCont.style.backgroundColor = "white"; // white background for uncompleted task
      taskContCheckedOrNotDiv.innerHTML = `<svg width="20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
        <!--!Font Awesome Free v7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.-->
        <path fill="#ffffff"
        d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z" />
        </svg>`;
      taskContCheckedOrNotDiv.style.backgroundColor = "#43a047"; // green background for completed task
    }
  });
  taskContUpdateDiv.innerHTML = `<svg width="20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
    <!--!Font Awesome Free v7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.-->
    <path fill="#ffffff"
        d="M100.4 417.2C104.5 402.6 112.2 389.3 123 378.5L304.2 197.3L338.1 163.4C354.7 180 389.4 214.7 442.1 267.4L476 301.3L442.1 335.2L260.9 516.4C250.2 527.1 236.8 534.9 222.2 539L94.4 574.6C86.1 576.9 77.1 574.6 71 568.4C64.9 562.2 62.6 553.3 64.9 545L100.4 417.2zM156 413.5C151.6 418.2 148.4 423.9 146.7 430.1L122.6 517L209.5 492.9C215.9 491.1 221.7 487.8 226.5 483.2L155.9 413.5zM510 267.4C493.4 250.8 458.7 216.1 406 163.4L372 129.5C398.5 103 413.4 88.1 416.9 84.6C430.4 71 448.8 63.4 468 63.4C487.2 63.4 505.6 71 519.1 84.6L554.8 120.3C568.4 133.9 576 152.3 576 171.4C576 190.5 568.4 209 554.8 222.5C551.3 226 536.4 240.9 509.9 267.4z" />
    </svg>`;
  taskContDeleteDiv.innerHTML = `<svg width="20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
    <!--!Font Awesome Free v7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.-->
    <path fill="#ffffff"
        d="M232.7 69.9L224 96L128 96C110.3 96 96 110.3 96 128C96 145.7 110.3 160 128 160L512 160C529.7 160 544 145.7 544 128C544 110.3 529.7 96 512 96L416 96L407.3 69.9C402.9 56.8 390.7 48 376.9 48L263.1 48C249.3 48 237.1 56.8 232.7 69.9zM512 208L128 208L149.1 531.1C150.7 556.4 171.7 576 197 576L443 576C468.3 576 489.3 556.4 490.9 531.1L512 208z" />
    </svg>`;
  taskContCheckedOrNotDiv.innerHTML = `<svg width="20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
    <!--!Font Awesome Free v7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.-->
    <path fill="#ffffff"
        d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z" />
    </svg>`;

  taskContUpdateDiv.style.cssText = `
    cursor: pointer;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    margin-left: 20px;
    color: white;
    background-color: #673ab7`;
  taskContCheckedOrNotDiv.style.cssText = `
    cursor: pointer;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    margin-left: 20px;
    color: white;
    background-color: #43a047`;
  taskContDeleteDiv.style.cssText = `
    cursor: pointer;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    margin-left: 20px;
    color: white;
    background-color: #e53935`;
  taskContFunction.style.cssText = `
    display: flex;
    justify-content: space-between;
    align-items: center;
    `;
  taskContFunction.appendChild(taskContUpdateDiv);
  taskContFunction.appendChild(taskContCheckedOrNotDiv);
  taskContFunction.appendChild(taskContDeleteDiv);
  taskCont.appendChild(taskContContent);
  taskCont.appendChild(taskContFunction);
  taskContsContainer.appendChild(taskCont);
  tasksContainer.appendChild(taskContsContainer);
  return { taskCont, taskContCheckedOrNotDiv };
}

//the array of tasks
let arrOfTasks = [];

// Function add tasks
addTaskInput.addEventListener("click", () => {
  let taskName = prompt("Enter the task name:");
  if (!taskName) {
    taskName = "null";
  }
  let obj = {
    id: arrOfTasks.length == 0 ? 0 : arrOfTasks.length,
    title: taskName,
    date: new Date().toLocaleDateString(),
    isChecked: false,
  };
  arrOfTasks.push(obj);
  localStorage.setItem("tasks", JSON.stringify(arrOfTasks));
  createTasksContainer(obj);
});

console.log(arrOfTasks);

window.onload = () => {
  let tasks = JSON.parse(localStorage.getItem("tasks"));
  if (tasks) {
    tasks.forEach((task) => {
      let { taskCont, taskContCheckedOrNotDiv } = createTasksContainer(task);
      if (task.isChecked) {
        taskCont.style.backgroundColor = "#c8e6c9"; // greenish background for completed task
        taskContCheckedOrNotDiv.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width="20">
                  <!--!Font Awesome Free v7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.-->
                  <path fill="#ffffff"
                      d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z" />
                  </svg>`;
        taskContCheckedOrNotDiv.style.backgroundColor = "#8243a0ff"; // green background for completed task
      } else {
        taskCont.style.backgroundColor = "white"; // white background for uncompleted task
        taskContCheckedOrNotDiv.innerHTML = `<svg width="20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                  <!--!Font Awesome Free v7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.-->
                  <path fill="#ffffff"
                      d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z" />
                  </svg>`;
        taskContCheckedOrNotDiv.style.backgroundColor = "#43a047"; // green background for completed task
      }
      arrOfTasks.push(task);
      localStorage.setItem("tasks", JSON.stringify(arrOfTasks));
    });
  }
};

window.onchange = () => {
  let tasks = JSON.parse(localStorage.getItem("tasks"));
  if (tasks) {
    tasks.forEach((task) => {
      let check = createTasksContainer(task);
      arrOfTasks.push(task);
      localStorage.setItem("tasks", JSON.stringify(arrOfTasks));
    });
  }
};
// function to delete a task

let deleteTask = (id) => {
  let arrOfTasks = JSON.parse(localStorage.getItem("tasks"));
  let idx = arrOfTasks.findIndex((task) => task.id == id);
  arrOfTasks.forEach((task) => {
    if (task.id == id) {
      arrOfTasks.splice(idx, 1);
      localStorage.setItem("tasks", JSON.stringify(arrOfTasks));
    }
  });
};
