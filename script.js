document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.querySelector("#newtask");
  const taskSection = document.querySelector(".tasks");
  const addButton = document.querySelector("#addBtn");

  // Add task with Enter key
  taskInput.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
      createTask();
    }
  });

  // Add task with button click
  addButton.addEventListener("click", () => {
    createTask();
  });

  // Create a new task
  function createTask() {
    const taskText = taskInput.value.trim();

    if (taskText.length === 0) {
      alert("The task field is blank. Add a task.");
      return;
    }

    const task = document.createElement("div");
    task.className = "task";
    task.innerHTML = `
      <label>
        <input type="checkbox" class="check-task">
        <p>${taskText}</p>
      </label>
      <div class="delete">X</div>
    `;

    // Append the task to the section
    taskSection.appendChild(task);

    // Delete functionality
    task.querySelector(".delete").addEventListener("click", () => {
      task.remove();
      handleOverflow();
    });

    // Mark complete functionality
    task.querySelector(".check-task").addEventListener("change", function () {
      const taskText = this.parentElement.querySelector("p");
      this.checked
        ? taskText.classList.add("checked")
        : taskText.classList.remove("checked");
    });

    // Clear input
    taskInput.value = "";

    // Handle overflow
    handleOverflow();
  }

  // Handle scroll height and overflow class
  function handleOverflow() {
    taskSection.scrollHeight >= 300
      ? taskSection.classList.add("overflow")
      : taskSection.classList.remove("overflow");
  }
});
