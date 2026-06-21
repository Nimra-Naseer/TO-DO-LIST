// Get HTML elements
const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const taskContainer = document.getElementById("taskContainer");

// Add task when button is clicked
addBtn.addEventListener("click", addTask);

// Main function to create a task
function addTask() {

    // Get values from inputs
    const taskText = taskInput.value.trim();
    const dueDate = dateInput.value;

    // Validation
    if (taskText === "" || dueDate === "") {
        alert("Please enter task and due date.");
        return;
    }

    // Create task card
    const taskCard = document.createElement("div");

    taskCard.className =
        "bg-white border border-gray-200 shadow-md rounded-2xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center";

    // Add task content
    taskCard.innerHTML = `
        <div>
            <h3 class="task-title text-xl font-semibold text-slate-800">
                ${taskText}
            </h3>

            <p class="text-gray-500 mt-1">
                📅 Due Date:
                <span class="font-medium">${dueDate}</span>
            </p>
        </div>

        <div class="flex gap-3 mt-4 md:mt-0">

            <!-- Complete Button -->
            <button class="done-btn bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg">
                Done
            </button>

            <!-- Delete Button -->
            <button class="delete-btn bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg">
                Delete
            </button>

        </div>
    `;

    // Add card to task container
    taskContainer.appendChild(taskCard);

    // Clear inputs
    taskInput.value = "";
    dateInput.value = "";

    // Get buttons inside current card
    const doneBtn = taskCard.querySelector(".done-btn");
    const deleteBtn = taskCard.querySelector(".delete-btn");

    // Done button functionality
    doneBtn.addEventListener("click", function () {

        const title = taskCard.querySelector(".task-title");

        // Toggle completed style
        title.classList.toggle("line-through");
        title.classList.toggle("text-gray-400");

        taskCard.classList.toggle("bg-green-100");
    });

    // Delete button functionality
    deleteBtn.addEventListener("click", function () {

        taskCard.remove();

    });
}