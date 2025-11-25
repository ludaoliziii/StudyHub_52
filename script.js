class TaskManager {
    constructor() {
        this.tasks = JSON.parse(localStorage.getItem('studyhub_tasks')) || [];
        this.init();
    }

    init() {
        this.renderTasks();
        this.updateProgress();
    }

    addTask(text) {
        if (text.trim() === '') return;
        
        const task = {
            id: Date.now(),
            text: text.trim(),
            completed: false,
            createdAt: new Date().toISOString()
        };
        
        this.tasks.push(task);
        this.saveTasks();
        this.renderTasks();
        this.updateProgress();
    }

    toggleTask(id) {
        this.tasks = this.tasks.map(task => 
            task.id === id ? {...task, completed: !task.completed} : task
        );
        this.saveTasks();
        this.renderTasks();
        this.updateProgress();
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveTasks();
        this.renderTasks();
        this.updateProgress();
    }

    saveTasks() {
        localStorage.setItem('studyhub_tasks', JSON.stringify(this.tasks));
    }

    renderTasks() {
        const taskList = document.getElementById('taskList');
        taskList.innerHTML = '';

        this.tasks.forEach(task => {
            const li = document.createElement('li');
            li.className = `task-item ${task.completed ? 'task-completed' : ''}`;
            li.innerHTML = `
                <span onclick="taskManager.toggleTask(${task.id})">${task.text}</span>
                <button onclick="taskManager.deleteTask(${task.id})">删除</button>
            `;
            taskList.appendChild(li);
        });
    }

    updateProgress() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(task => task.completed).length;
        const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

        document.getElementById('completedCount').textContent = completed;
        document.getElementById('totalCount').textContent = total;
        document.getElementById('progressFill').style.width = `${percentage}%`;
        document.getElementById('progressFill').textContent = `${percentage}%`;
    }
}

// 初始化任务管理器
const taskManager = new TaskManager();

function addTask() {
    const input = document.getElementById('taskInput');
    taskManager.addTask(input.value);
    input.value = '';
}

// 支持回车键添加任务
document.getElementById('taskInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});