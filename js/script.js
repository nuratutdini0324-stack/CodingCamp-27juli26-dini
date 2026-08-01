// ===== UTILITY FUNCTIONS =====
const saveToLocalStorage = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
};

const getFromLocalStorage = (key) => {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
};

// ===== THEME TOGGLE (Challenge 1: Dark/Light Mode) =====
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.querySelector('.theme-icon');

const initTheme = () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
};

const updateThemeIcon = (theme) => {
    themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
};

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

// ===== TIME AND DATE =====
const currentTimeElement = document.getElementById('currentTime');
const currentDateElement = document.getElementById('currentDate');

const updateTimeAndDate = () => {
    const now = new Date();
    
    // Time
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    currentTimeElement.textContent = `${hours}:${minutes}:${seconds}`;
    
    // Date
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    currentDateElement.textContent = now.toLocaleDateString('en-US', options);
};

// ===== GREETING (Challenge 2: Custom Name) =====
const greetingMessage = document.getElementById('greetingMessage');
const userNameInput = document.getElementById('userName');
const saveNameBtn = document.getElementById('saveName');
const userGreeting = document.getElementById('userGreeting');

const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
};

const updateGreeting = () => {
    const userName = getFromLocalStorage('userName');
    const greeting = getGreeting();
    
    if (userName) {
        greetingMessage.textContent = greeting;
        userGreeting.textContent = `${userName}! 👋`;
        userGreeting.classList.remove('hidden');
        userNameInput.value = userName;
    } else {
        greetingMessage.textContent = greeting;
        userGreeting.classList.add('hidden');
    }
};

saveNameBtn.addEventListener('click', () => {
    const name = userNameInput.value.trim();
    if (name) {
        saveToLocalStorage('userName', name);
        updateGreeting();
    }
});

userNameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        saveNameBtn.click();
    }
});

// ===== FOCUS TIMER (Pomodoro with Challenge 3: Change Duration) =====
const timerDisplay = document.getElementById('timerDisplay');
const startTimerBtn = document.getElementById('startTimer');
const stopTimerBtn = document.getElementById('stopTimer');
const resetTimerBtn = document.getElementById('resetTimer');
const timerDurationInput = document.getElementById('timerDuration');
const applyDurationBtn = document.getElementById('applyDuration');

let timerInterval = null;
let timerSeconds = 25 * 60; // Default 25 minutes
let timerDuration = 25 * 60;

const initTimer = () => {
    const savedDuration = getFromLocalStorage('timerDuration');
    if (savedDuration) {
        timerDuration = savedDuration;
        timerSeconds = savedDuration;
        timerDurationInput.value = savedDuration / 60;
    }
    updateTimerDisplay();
};

const updateTimerDisplay = () => {
    const minutes = Math.floor(timerSeconds / 60);
    const seconds = timerSeconds % 60;
    timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

const startTimer = () => {
    if (timerInterval) return; // Already running
    
    timerInterval = setInterval(() => {
        timerSeconds--;
        updateTimerDisplay();
        
        if (timerSeconds <= 0) {
            stopTimer();
            alert('🎉 Timer completed! Great work!');
            timerSeconds = timerDuration;
            updateTimerDisplay();
        }
    }, 1000);
    
    startTimerBtn.disabled = true;
};

const stopTimer = () => {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        startTimerBtn.disabled = false;
    }
};

const resetTimer = () => {
    stopTimer();
    timerSeconds = timerDuration;
    updateTimerDisplay();
};

applyDurationBtn.addEventListener('click', () => {
    const newDuration = parseInt(timerDurationInput.value);
    if (newDuration && newDuration > 0 && newDuration <= 60) {
        timerDuration = newDuration * 60;
        timerSeconds = timerDuration;
        saveToLocalStorage('timerDuration', timerDuration);
        updateTimerDisplay();
        stopTimer();
    } else {
        alert('Please enter a valid duration between 1 and 60 minutes.');
    }
});

startTimerBtn.addEventListener('click', startTimer);
stopTimerBtn.addEventListener('click', stopTimer);
resetTimerBtn.addEventListener('click', resetTimer);

// ===== TO-DO LIST (Challenge 4: Prevent Duplicate Tasks) =====
const todoInput = document.getElementById('todoInput');
const addTodoBtn = document.getElementById('addTodo');
const todoList = document.getElementById('todoList');
const duplicateWarning = document.getElementById('duplicateWarning');

let todos = [];

const initTodos = () => {
    todos = getFromLocalStorage('todos') || [];
    renderTodos();
};

const saveTodos = () => {
    saveToLocalStorage('todos', todos);
};

const renderTodos = () => {
    todoList.innerHTML = '';
    
    if (todos.length === 0) {
        todoList.innerHTML = '<li style="text-align: center; color: var(--text-secondary); padding: 20px;">No tasks yet. Add one to get started!</li>';
        return;
    }
    
    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.done ? 'done' : ''}`;
        li.dataset.index = index;
        
        if (todo.editing) {
            li.innerHTML = `
                <input type="text" value="${todo.text}" class="edit-input" data-index="${index}">
                <button class="btn btn-success save-edit-btn" data-index="${index}">Save</button>
                <button class="btn btn-secondary cancel-edit-btn" data-index="${index}">Cancel</button>
            `;
        } else {
            li.innerHTML = `
                <input type="checkbox" ${todo.done ? 'checked' : ''} data-index="${index}">
                <span class="todo-text">${todo.text}</span>
                <div class="todo-actions">
                    <button class="btn btn-edit edit-btn" data-index="${index}">Edit</button>
                    <button class="btn btn-danger delete-btn" data-index="${index}">Delete</button>
                </div>
            `;
        }
        
        todoList.appendChild(li);
    });
    
    attachTodoEventListeners();
};

const attachTodoEventListeners = () => {
    // Toggle done
    document.querySelectorAll('.todo-item input[type="checkbox"]').forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            const index = parseInt(e.target.dataset.index);
            todos[index].done = e.target.checked;
            saveTodos();
            renderTodos();
        });
    });
    
    // Delete
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(e.target.dataset.index);
            if (confirm('Are you sure you want to delete this task?')) {
                todos.splice(index, 1);
                saveTodos();
                renderTodos();
            }
        });
    });
    
    // Edit
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(e.target.dataset.index);
            todos[index].editing = true;
            renderTodos();
        });
    });
    
    // Save edit
    document.querySelectorAll('.save-edit-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(e.target.dataset.index);
            const input = document.querySelector(`.edit-input[data-index="${index}"]`);
            const newText = input.value.trim();
            
            if (newText) {
                // Check for duplicates (excluding current item)
                const isDuplicate = todos.some((todo, i) => 
                    i !== index && todo.text.toLowerCase() === newText.toLowerCase()
                );
                
                if (isDuplicate) {
                    showDuplicateWarning();
                    return;
                }
                
                todos[index].text = newText;
                todos[index].editing = false;
                saveTodos();
                renderTodos();
            }
        });
    });
    
    // Cancel edit
    document.querySelectorAll('.cancel-edit-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(e.target.dataset.index);
            todos[index].editing = false;
            renderTodos();
        });
    });
    
    // Handle Enter key in edit input
    document.querySelectorAll('.edit-input').forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const index = parseInt(e.target.dataset.index);
                document.querySelector(`.save-edit-btn[data-index="${index}"]`).click();
            }
        });
    });
};

const showDuplicateWarning = () => {
    duplicateWarning.classList.remove('hidden');
    setTimeout(() => {
        duplicateWarning.classList.add('hidden');
    }, 3000);
};

const addTodo = () => {
    const text = todoInput.value.trim();
    
    if (!text) {
        return;
    }
    
    // Check for duplicates (Challenge 4)
    const isDuplicate = todos.some(todo => 
        todo.text.toLowerCase() === text.toLowerCase()
    );
    
    if (isDuplicate) {
        showDuplicateWarning();
        return;
    }
    
    todos.push({
        text: text,
        done: false,
        editing: false
    });
    
    saveTodos();
    renderTodos();
    todoInput.value = '';
};

addTodoBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

// ===== QUICK LINKS =====
const linkNameInput = document.getElementById('linkName');
const linkUrlInput = document.getElementById('linkUrl');
const addLinkBtn = document.getElementById('addLink');
const quickLinksContainer = document.getElementById('quickLinks');

let links = [];

const initLinks = () => {
    links = getFromLocalStorage('links') || [];
    renderLinks();
};

const saveLinks = () => {
    saveToLocalStorage('links', links);
};

const renderLinks = () => {
    quickLinksContainer.innerHTML = '';
    
    if (links.length === 0) {
        quickLinksContainer.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 20px;">No quick links yet. Add your favorite sites!</p>';
        return;
    }
    
    links.forEach((link, index) => {
        const linkDiv = document.createElement('div');
        linkDiv.className = 'link-item';
        linkDiv.innerHTML = `
            <a href="${link.url}" target="_blank" rel="noopener noreferrer">${link.name}</a>
            <button class="btn btn-danger delete-link-btn" data-index="${index}">Remove</button>
        `;
        quickLinksContainer.appendChild(linkDiv);
    });
    
    attachLinkEventListeners();
};

const attachLinkEventListeners = () => {
    document.querySelectorAll('.delete-link-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(e.target.dataset.index);
            if (confirm('Remove this link?')) {
                links.splice(index, 1);
                saveLinks();
                renderLinks();
            }
        });
    });
};

const addLink = () => {
    const name = linkNameInput.value.trim();
    const url = linkUrlInput.value.trim();
    
    if (!name || !url) {
        alert('Please enter both name and URL.');
        return;
    }
    
    // Basic URL validation
    try {
        new URL(url);
    } catch (e) {
        alert('Please enter a valid URL (must start with http:// or https://)');
        return;
    }
    
    links.push({ name, url });
    saveLinks();
    renderLinks();
    
    linkNameInput.value = '';
    linkUrlInput.value = '';
};

addLinkBtn.addEventListener('click', addLink);

linkUrlInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addLink();
    }
});

// ===== INITIALIZATION =====
const init = () => {
    initTheme();
    updateTimeAndDate();
    setInterval(updateTimeAndDate, 1000);
    updateGreeting();
    setInterval(updateGreeting, 60000); // Update greeting every minute
    initTimer();
    initTodos();
    initLinks();
};

// Start the app when DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
