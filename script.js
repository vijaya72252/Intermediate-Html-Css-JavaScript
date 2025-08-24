// Contact form validation
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const formMsg = document.getElementById("formMessage");

  if (!name || !email || !message) {
    formMsg.textContent = "⚠ Please fill in all fields!";
    formMsg.style.color = "red";
  } else {
    formMsg.textContent = "✅ Message Sent Successfully!";
    formMsg.style.color = "green";
    this.reset();
  }
});

// To-Do List logic
function addTask() {
  const input = document.getElementById("todoInput");
  const taskText = input.value.trim();
  const list = document.getElementById("todoList");

  if (taskText) {
    const li = document.createElement("li");
    li.innerHTML = `
      ${taskText}
      <button onclick="this.parentElement.remove()">Delete</button>
    `;
    list.appendChild(li);
    input.value = "";
  }
}

