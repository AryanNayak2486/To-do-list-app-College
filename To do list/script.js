document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("todo-input");
  const addBtn = document.getElementById("add-btn");
  const todoList = document.getElementById("todo-list");

  const addTask = () => {
    const taskText = input.value.trim();

    if (taskText === "") return; // Don't add empty tasks

    // Create the list item (li)
    const li = document.createElement("li");
    li.innerHTML = `
            <span>${taskText}</span>
            <div class="actions">
                <button class="check-btn">✓</button>
                <button class="delete-btn">✕</button>
            </div>
        `;

    // Add "Complete" functionality
    li.querySelector(".check-btn").addEventListener("click", () => {
      li.classList.toggle("completed");
    });

    // Add "Delete" functionality
    li.querySelector(".delete-btn").addEventListener("click", () => {
      li.remove();
    });

    // Append to the list and clear input
    todoList.appendChild(li);
    input.value = "";
    input.focus();
  };

  // Click button to add
  addBtn.addEventListener("click", addTask);

  // Press 'Enter' key to add
  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
  });
});
