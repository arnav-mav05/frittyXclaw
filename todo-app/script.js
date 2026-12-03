// ===== State =====
let todos = [];
let currentFilter = 'all';
let editingId = null;

// ===== DOM Elements =====
const newTodoInput = document.querySelector('.new-todo');
const addBtn = document.querySelector('.add-btn');
const todoList = document.querySelector('#todoList');
const filterBtns = document.querySelectorAll('.filter-btn');
const clearCompletedBtn = document.querySelector('.clear-completed');
const statsCount = document.querySelector('.stats-count');

// ===== Init =====
function init() {
    loadFromStorage();
    render();
    attachEvents();
}

// ===== Storage =====
function saveToStorage() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function loadFromStorage() {
    const stored = localStorage.getItem('todos');
    if (stored) {
        try {
            todos = JSON.parse(stored);
        } catch {
            todos = [];
        }
    }
}

// ===== Render =====
function render() {
    const filtered = getFilteredTodos();
    
    todoList.innerHTML = filtered.map(todo => `
        <li class="todo-item" data-id="${todo.id}" ${todo.completed ? 'data-completed="true"' : ''}>
            <div class="todo-checkbox ${todo.completed ? 'checked' : ''}" data-id="${todo.id}"></div>
            <span class="todo-text" data-id="${todo.id}">${escapeHtml(todo.text)}</span>
            <div class="todo-actions">
                <button class="edit-btn" data-id="${todo.id}">Edit</button>
                <button class="delete-btn" data-id="${todo.id}">Delete</button>
            </div>
        </li>
    `).join('');
    
    updateStats();
    updateClearButton();
    updateFilterButtons();
}

function getFilteredTodos() {
    switch (currentFilter) {
        case 'active':
            return todos.filter(t => !t.completed);
        case 'completed':
            return todos.filter(t => t.completed);
        default:
            return todos;
    }
}

function updateStats() {
    const activeCount = todos.filter(t => !t.completed).length;
    statsCount.textContent = activeCount;
}

function updateClearButton() {
    const hasCompleted = todos.some(t => t.completed);
    clearCompletedBtn.style.display = hasCompleted ? 'block' : 'none';
}

function updateFilterButtons() {
    filterBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === currentFilter);
    });
}

// ===== Events =====
function attachEvents() {
    // Add todo
    addBtn.addEventListener('click', addTodo);
    newTodoInput.addEventListener('keypress', e => {
        if (e.key === 'Enter') addTodo();
    });

    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentFilter = btn.dataset.filter;
            render();
        });
    });

    // Clear completed
    clearCompletedBtn.addEventListener('click', clearCompleted);

    // Event delegation for todo items
    todoList.addEventListener('click', e => {
        const target = e.target;
        const id = target.dataset.id;
        
        if (!id) return;
        
        if (target.classList.contains('todo-checkbox')) {
            toggleComplete(id);
        } else if (target.classList.contains('delete-btn')) {
            deleteTodo(id);
        } else if (target.classList.contains('edit-btn')) {
            startEdit(id);
        } else if (target.classList.contains('todo-text')) {
            startEdit(id);
        }
    });

    // Handle edit mode
    todoList.addEventListener('keydown', e => {
        if (e.key === 'Enter' && e.target.classList.contains('edit-input')) {
            finishEdit(e.target.dataset.id, e.target.value);
        }
        if (e.key === 'Escape' && e.target.classList.contains('edit-input')) {
            cancelEdit();
        }
    });
}

// ===== Actions =====
function addTodo() {
    const text = newTodoInput.value.trim();
    if (!text) return;
    
    todos.unshift({
        id: Date.now().toString(),
        text,
        completed: false
    });
    
    newTodoInput.value = '';
    saveAndRender();
}

function toggleComplete(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveAndRender();
    }
}

function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    saveAndRender();
}

function startEdit(id) {
    if (editingId) return; // Only one edit at a time
    
    const todo = todos.find(t => t.id === id);
    if (!todo) return;
    
    editingId = id;
    const item = document.querySelector(`.todo-item[data-id="${id}"]`);
    const textSpan = item.querySelector('.todo-text');
    
    textSpan.innerHTML = `
        <input type="text" class="edit-input" value="${escapeHtml(todo.text)}" data-id="${id}">
    `;
    
    const input = textSpan.querySelector('.edit-input');
    input.focus();
    input.select();
}

function finishEdit(id, newText) {
    newText = newText.trim();
    if (newText) {
        const todo = todos.find(t => t.id === id);
        if (todo) {
            todo.text = newText;
            saveAndRender();
        }
    }
    editingId = null;
}

function cancelEdit() {
    editingId = null;
    render();
}

function clearCompleted() {
    todos = todos.filter(t => !t.completed);
    saveAndRender();
}

// ===== Helpers =====
function saveAndRender() {
    saveToStorage();
    render();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ===== Start =====
init();
