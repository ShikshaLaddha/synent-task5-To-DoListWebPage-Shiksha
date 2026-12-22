const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');
const countText = document.getElementById('count-text');
const clearDoneBtn = document.getElementById('clear-done');

const STORAGE_KEY = 'daily_tasks_data';
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function updateCount() {
  const remaining = tasks.filter(task => !task.done).length;
  countText.textContent = `${remaining} ${remaining === 1 ? 'task' : 'tasks'} left`;
}

function renderTasks() {
  list.innerHTML = '';

  if (tasks.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'empty-msg';
    empty.textContent = 'No tasks yet. Add one above to get started.';
    list.appendChild(empty);
    updateCount();
    return;
  }

  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = task.done ? 'task-item done' : 'task-item';

    const label = document.createElement('label');
    label.className = 'task-left';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.addEventListener('change', () => toggleTask(task.id));

    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = task.text;

    label.appendChild(checkbox);
    label.appendChild(span);

    const delBtn = document.createElement('button');
    delBtn.className = 'delete-btn';
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', () => deleteTask(task.id));

    li.appendChild(label);
    li.appendChild(delBtn);
    list.appendChild(li);
  });

  updateCount();
}

function addTask(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  tasks.unshift({
    id: Date.now(),
    text: trimmed,
    done: false
  });

  saveTasks();
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, done: !task.done } : task
  );
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}

form.addEventListener('submit', e => {
  e.preventDefault();
  addTask(input.value);
  input.value = '';
  input.focus();
});

clearDoneBtn.addEventListener('click', () => {
  tasks = tasks.filter(task => !task.done);
  saveTasks();
  renderTasks();
});

renderTasks();