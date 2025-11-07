window.addEventListener("DOMContentLoaded", function () {
  var addButtons = document.querySelectorAll(".add-btn");
  var lists = document.querySelectorAll(".task-list");

  // Add task button click
  for (var i = 0; i < addButtons.length; i++) {
    addButtons[i].addEventListener("click", function () {
      var column = this.getAttribute("data-column");
      var list = document.getElementById(column + "List");

      // Remove "No Tasks" message if present
      var emptyMsg = list.querySelector("p.text-gray-400");
      if (emptyMsg) {
        emptyMsg.remove();
      }

      // Create new task element
      var task = document.createElement("div");
      task.className =
        "task bg-white/10 text-gray-200 px-3 py-2 rounded-md border border-white/20 flex justify-between items-center cursor-grab";
      task.draggable = true;
      task.innerHTML =
        '<span contenteditable="true" class="flex-1 outline-none">New Task</span>' +
        '<button class="delete-task text-red-400 hover:text-red-600 transition">✕</button>';

      // Append task to list
      list.appendChild(task);

      // Delete button functionality
      var deleteBtn = task.querySelector(".delete-task");
      deleteBtn.addEventListener("click", function () {
        task.remove();
        updateCounts();
        if (list.children.length === 0) {
          list.innerHTML = '<p class="text-gray-400 text-center">No Tasks</p>';
        }
      });

      enableDrag(task);
      updateCounts();
    });
  }

  // Dragging functionality
  for (var j = 0; j < lists.length; j++) {
    lists[j].addEventListener("dragover", function (e) {
      e.preventDefault();
      this.classList.add("bg-white/5");
    });

    lists[j].addEventListener("dragleave", function () {
      this.classList.remove("bg-white/5");
    });

    lists[j].addEventListener("drop", function (e) {
      e.preventDefault();
      var dragged = document.querySelector(".dragging");
      this.appendChild(dragged);
      this.classList.remove("bg-white/5");
      updateCounts();
    });
  }

  // Helper function to enable dragging for a task
  function enableDrag(task) {
    task.addEventListener("dragstart", function () {
      task.classList.add("opacity-50", "dragging");
    });

    task.addEventListener("dragend", function () {
      task.classList.remove("opacity-50", "dragging");
    });
  }

  // Update task count in each column
  function updateCounts() {
    var columns = ["todo", "in-progress", "done"];
    for (var k = 0; k < columns.length; k++) {
      var col = columns[k];
      var list = document.getElementById(col + "List");
      var count = list.querySelectorAll(".task").length;
      document.getElementById(col + "Count").textContent = count;
    }
  }
});
