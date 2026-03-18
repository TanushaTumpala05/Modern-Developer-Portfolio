let projects = [
  { name: "Portfolio Website", category: "web", rating: 5, img: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6" },
  { name: "To-Do App", category: "app", rating: 4, img: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b" },
  { name: "E-commerce Page", category: "web", rating: 3, img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c" }
];

const projectList = document.getElementById("projectList");

function displayProjects(data) {
  projectList.innerHTML = "";
  data.forEach(p => {
    let div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <img src="${p.img}">
      <h3>${p.name}</h3>
      <p>${p.category}</p>
      <p>⭐ ${p.rating}</p>
    `;
    projectList.appendChild(div);
  });
}

displayProjects(projects);

document.getElementById("filterSelect").addEventListener("change", function () {
  let value = this.value;
  let filtered = value === "all" ? projects : projects.filter(p => p.category === value);
  displayProjects(filtered);
});

document.getElementById("sortSelect").addEventListener("change", function () {
  let sorted = [...projects];
  if (this.value === "rating") {
    sorted.sort((a, b) => b.rating - a.rating);
  }
  displayProjects(sorted);
});

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, i) => {
    let li = document.createElement("li");
    li.innerHTML = `${task} <button onclick="deleteTask(${i})">X</button>`;
    list.appendChild(li);
  });
}

function addTask() {
  let input = document.getElementById("taskInput");
  if (input.value.trim() === "") return;

  tasks.push(input.value);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  input.value = "";
  renderTasks();
}

function deleteTask(i) {
  tasks.splice(i, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

renderTasks();

function sendMessage() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  if (name === "" || email === "" || message === "") {
    alert("Please fill all fields");
    return;
  }

  let topMsg = document.getElementById("topMessage");
  topMsg.innerText = "Message Sent Successfully ✅";
  topMsg.style.display = "block";

  setTimeout(() => {
    topMsg.style.display = "none";
  }, 3000);

  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("message").value = "";
}