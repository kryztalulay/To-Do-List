var tasks     = [];
var history   = [];
var editIndex = null;

var taskListEl      = document.getElementById('taskList');
var historyListEl   = document.getElementById('historyList');
var emptyMsg        = document.getElementById('emptyMsg');
var historyEmptyMsg = document.getElementById('historyEmptyMsg');
var taskInput       = document.getElementById('taskInput');
var dueDateInput    = document.getElementById('dueDateInput');
var modalTitle      = document.getElementById('modalTitle');
var modalOverlay    = document.getElementById('modalOverlay');

// Switch between pages
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(function (p) {
    p.classList.remove('active');
  });
  document.getElementById(pageId).classList.add('active');
  if (pageId === 'historyPage') renderHistory();
}

// Open modal to add a new task
function openAddModal() {
  editIndex = null;
  modalTitle.textContent = 'Add a new task';
  taskInput.value = '';
  dueDateInput.value = '';
  modalOverlay.classList.add('open');
  taskInput.focus();
}

// Open modal to edit an existing task
function openEditModal(index) {
  editIndex = index;
  modalTitle.textContent = 'Edit task';
  taskInput.value = tasks[index].name;
  dueDateInput.value = tasks[index].due;
  modalOverlay.classList.add('open');
  taskInput.focus();
}

// Close the modal
function closeModal() {
  modalOverlay.classList.remove('open');
}

// Close modal when clicking backdrop
modalOverlay.addEventListener('click', function (e) {
  if (e.target === modalOverlay) closeModal();
});

// Save (add or edit) a task
function saveTask() {
  var name = taskInput.value.trim();
  var due  = dueDateInput.value;
  if (name === '') return;

  if (editIndex === null) {
    tasks.push({ name: name, due: due, status: 'In Progress' });
  } else {
    tasks[editIndex].name = name;
    tasks[editIndex].due  = due;
  }

  closeModal();
  renderTasks();
}

// Mark a task as completed
function completeTask(index) {
  tasks[index].status = 'Completed';
  history.push({ name: tasks[index].name, due: tasks[index].due, action: 'completed' });
  renderTasks();
}

// Delete a task
function deleteTask(index) {
  history.push({ name: tasks[index].name, due: tasks[index].due, action: 'deleted' });
  tasks.splice(index, 1);
  renderTasks();
}

// Render the task list
function renderTasks() {
  taskListEl.innerHTML = '';

  if (tasks.length === 0) {
    emptyMsg.classList.add('visible');
    return;
  }

  emptyMsg.classList.remove('visible');

  tasks.forEach(function (task, index) {
    var done = task.status === 'Completed';

    var card = document.createElement('div');
    card.className = 'task-card' + (done ? ' completed' : '');

    var left = document.createElement('div');
    left.className = 'task-left';
    left.innerHTML =
      '<div class="task-name' + (done ? ' completed' : '') + '">' + task.name + '</div>' +
      '<div class="task-meta">' +
        (task.due ? '📅 ' + task.due : 'No date') +
        ' &nbsp;<span class="badge ' + (done ? 'badge-done' : 'badge-progress') + '">' + task.status + '</span>' +
      '</div>';

    var actions = document.createElement('div');
    actions.className = 'task-actions';

    if (!done) {
      var doneBtn = document.createElement('button');
      doneBtn.className = 'btn btn-sm btn-done';
      doneBtn.textContent = 'Done';
      doneBtn.addEventListener('click', function () { completeTask(index); });
      actions.appendChild(doneBtn);

      var editBtn = document.createElement('button');
      editBtn.className = 'btn btn-sm';
      editBtn.textContent = 'Edit';
      editBtn.addEventListener('click', function () { openEditModal(index); });
      actions.appendChild(editBtn);
    }

    var delBtn = document.createElement('button');
    delBtn.className = 'btn btn-sm btn-danger';
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', function () { deleteTask(index); });
    actions.appendChild(delBtn);

    card.appendChild(left);
    card.appendChild(actions);
    taskListEl.appendChild(card);
  });
}

// Render the history list
function renderHistory() {
  historyListEl.innerHTML = '';

  if (history.length === 0) {
    historyEmptyMsg.classList.add('visible');
    return;
  }

  historyEmptyMsg.classList.remove('visible');

  history.slice().reverse().forEach(function (entry) {
    var item = document.createElement('div');
    item.className = 'history-entry';

    var left = document.createElement('div');
    left.innerHTML =
      '<div class="history-name">' + entry.name + '</div>' +
      '<div class="history-date">' + (entry.due || 'No date') + '</div>';

    var badge = document.createElement('span');
    badge.className = 'badge ' + (entry.action === 'deleted' ? 'badge-deleted' : 'badge-done');
    badge.textContent = entry.action;

    item.appendChild(left);
    item.appendChild(badge);
    historyListEl.appendChild(item);
  });
}

// Initial render
renderTasks();
