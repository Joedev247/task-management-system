// Task Management System JavaScript
class TaskManager {
    constructor() {
        this.tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        this.taskIdCounter = parseInt(localStorage.getItem('taskIdCounter')) || 1;
        this.filteredTasks = [...this.tasks];
        
        this.initializeElements();
        this.attachEventListeners();
        this.renderTasks();
        this.updateStats();
    }

    initializeElements() {
        // Input elements
        this.taskTitleInput = document.getElementById('taskTitle');
        this.taskDescriptionInput = document.getElementById('taskDescription');
        this.taskPrioritySelect = document.getElementById('taskPriority');
        this.taskDueDateInput = document.getElementById('taskDueDate');
        this.addTaskBtn = document.getElementById('addTaskBtn');

        // Filter and search elements
        this.searchInput = document.getElementById('searchInput');
        this.searchBtn = document.getElementById('searchBtn');
        this.priorityFilter = document.getElementById('priorityFilter');
        this.statusFilter = document.getElementById('statusFilter');
        this.dateFilter = document.getElementById('dateFilter');
        this.clearFiltersBtn = document.getElementById('clearFilters');

        // Display elements
        this.tasksContainer = document.getElementById('tasksContainer');
        this.totalTasksSpan = document.getElementById('totalTasks');
        this.completedTasksSpan = document.getElementById('completedTasks');
        this.pendingTasksSpan = document.getElementById('pendingTasks');
    }

    attachEventListeners() {
        // Add task functionality
        this.addTaskBtn.addEventListener('click', () => this.addTask());
        this.taskTitleInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTask();
        });

        // Search functionality
        this.searchInput.addEventListener('input', () => this.applyFilters());
        this.searchBtn.addEventListener('click', () => this.applyFilters());

        // Filter functionality
        this.priorityFilter.addEventListener('change', () => this.applyFilters());
        this.statusFilter.addEventListener('change', () => this.applyFilters());
        this.dateFilter.addEventListener('change', () => this.applyFilters());
        this.clearFiltersBtn.addEventListener('click', () => this.clearFilters());
    }

    addTask() {
        const title = this.taskTitleInput.value.trim();
        const description = this.taskDescriptionInput.value.trim();
        const priority = this.taskPrioritySelect.value;
        const dueDate = this.taskDueDateInput.value;

        if (!title) {
            alert('Please enter a task title!');
            this.taskTitleInput.focus();
            return;
        }

        const newTask = {
            id: this.taskIdCounter++,
            title,
            description,
            priority,
            dueDate,
            completed: false,
            createdAt: new Date().toISOString(),
            completedAt: null
        };

        this.tasks.unshift(newTask);
        this.saveToLocalStorage();
        this.clearInputs();
        this.applyFilters();
        this.updateStats();

        // Show success animation
        setTimeout(() => {
            const newTaskCard = this.tasksContainer.querySelector('.task-card');
            if (newTaskCard) {
                newTaskCard.classList.add('adding');
            }
        }, 100);
    }

    clearInputs() {
        this.taskTitleInput.value = '';
        this.taskDescriptionInput.value = '';
        this.taskPrioritySelect.value = 'medium';
        this.taskDueDateInput.value = '';
        this.taskTitleInput.focus();
    }

    toggleTaskCompletion(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            task.completed = !task.completed;
            task.completedAt = task.completed ? new Date().toISOString() : null;
            this.saveToLocalStorage();
            this.applyFilters();
            this.updateStats();
        }
    }

    deleteTask(taskId) {
        const taskCard = document.querySelector(`[data-task-id="${taskId}"]`);
        
        if (taskCard) {
            taskCard.classList.add('removing');
            
            setTimeout(() => {
                this.tasks = this.tasks.filter(t => t.id !== taskId);
                this.saveToLocalStorage();
                this.applyFilters();
                this.updateStats();
            }, 300);
        }
    }

    applyFilters() {
        const searchTerm = this.searchInput.value.toLowerCase();
        const priorityFilter = this.priorityFilter.value;
        const statusFilter = this.statusFilter.value;
        const dateFilter = this.dateFilter.value;

        this.filteredTasks = this.tasks.filter(task => {
            // Search filter
            const matchesSearch = !searchTerm || 
                task.title.toLowerCase().includes(searchTerm) ||
                task.description.toLowerCase().includes(searchTerm);

            // Priority filter
            const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;

            // Status filter
            const matchesStatus = statusFilter === 'all' ||
                (statusFilter === 'completed' && task.completed) ||
                (statusFilter === 'pending' && !task.completed);

            // Date filter
            const matchesDate = this.matchesDateFilter(task, dateFilter);

            return matchesSearch && matchesPriority && matchesStatus && matchesDate;
        });

        this.renderTasks();
    }

    matchesDateFilter(task, filter) {
        if (filter === 'all' || !task.dueDate) return true;

        const today = new Date();
        const taskDate = new Date(task.dueDate);
        
        // Reset time to compare dates only
        today.setHours(0, 0, 0, 0);
        taskDate.setHours(0, 0, 0, 0);

        switch (filter) {
            case 'today':
                return taskDate.getTime() === today.getTime();
            
            case 'week':
                const weekFromNow = new Date(today);
                weekFromNow.setDate(today.getDate() + 7);
                return taskDate >= today && taskDate <= weekFromNow;
            
            case 'overdue':
                return taskDate < today && !task.completed;
            
            default:
                return true;
        }
    }

    clearFilters() {
        this.searchInput.value = '';
        this.priorityFilter.value = 'all';
        this.statusFilter.value = 'all';
        this.dateFilter.value = 'all';
        this.applyFilters();
    }

    renderTasks() {
        if (this.filteredTasks.length === 0) {
            this.tasksContainer.innerHTML = `
                <div class="no-tasks-message">
                    <h3>No tasks found</h3>
                    <p>${this.tasks.length === 0 ? 'Add your first task to get started!' : 'Try adjusting your filters.'}</p>
                </div>
            `;
            return;
        }

        this.tasksContainer.innerHTML = this.filteredTasks.map(task => this.createTaskCard(task)).join('');
    }

    createTaskCard(task) {
        const isOverdue = this.isTaskOverdue(task);
        const dueDateDisplay = this.formatDueDate(task.dueDate);

        return `
            <div class="task-card ${task.completed ? 'completed' : ''}" data-task-id="${task.id}">
                <div class="task-header">
                    <h3 class="task-title">${this.escapeHtml(task.title)}</h3>
                    <span class="task-priority ${task.priority}">${task.priority}</span>
                </div>
                
                ${task.description ? `<p class="task-description">${this.escapeHtml(task.description)}</p>` : ''}
                
                <div class="task-meta">
                    <span class="task-created">Created: ${this.formatDate(task.createdAt)}</span>
                    ${task.dueDate ? `<span class="task-due-date ${isOverdue ? 'overdue' : ''}">Due: ${dueDateDisplay}</span>` : ''}
                </div>
                
                ${task.completed && task.completedAt ? `
                    <div class="task-meta">
                        <span class="task-completed">Completed: ${this.formatDate(task.completedAt)}</span>
                    </div>
                ` : ''}
                
                <div class="task-actions">
                    <button class="task-btn complete-btn ${task.completed ? 'completed' : ''}" 
                            onclick="taskManager.toggleTaskCompletion(${task.id})">
                        ${task.completed ? '✓ Completed' : 'Mark Complete'}
                    </button>
                    <button class="task-btn delete-btn" onclick="taskManager.deleteTask(${task.id})">
                        🗑️ Delete
                    </button>
                </div>
            </div>
        `;
    }

    isTaskOverdue(task) {
        if (!task.dueDate || task.completed) return false;
        const today = new Date();
        const taskDate = new Date(task.dueDate);
        today.setHours(0, 0, 0, 0);
        taskDate.setHours(0, 0, 0, 0);
        return taskDate < today;
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    formatDueDate(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    updateStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        const pending = total - completed;

        this.totalTasksSpan.textContent = `Total: ${total}`;
        this.completedTasksSpan.textContent = `Completed: ${completed}`;
        this.pendingTasksSpan.textContent = `Pending: ${pending}`;
    }

    saveToLocalStorage() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
        localStorage.setItem('taskIdCounter', this.taskIdCounter.toString());
    }

    // Export data for backup
    exportTasks() {
        const dataStr = JSON.stringify(this.tasks, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        
        const exportFileDefaultName = `tasks-backup-${new Date().toISOString().split('T')[0]}.json`;
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
    }

    // Import data from backup
    importTasks(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const importedTasks = JSON.parse(e.target.result);
                    if (Array.isArray(importedTasks)) {
                        this.tasks = importedTasks;
                        this.taskIdCounter = Math.max(...importedTasks.map(t => t.id), 0) + 1;
                        this.saveToLocalStorage();
                        this.applyFilters();
                        this.updateStats();
                        alert('Tasks imported successfully!');
                    }
                } catch (error) {
                    alert('Error importing tasks. Please check the file format.');
                }
            };
            reader.readAsText(file);
        }
    }

    // Clear all tasks
    clearAllTasks() {
        if (confirm('Are you sure you want to delete all tasks? This action cannot be undone.')) {
            this.tasks = [];
            this.taskIdCounter = 1;
            this.saveToLocalStorage();
            this.applyFilters();
            this.updateStats();
        }
    }
}

// Initialize the task manager when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.taskManager = new TaskManager();
});

// Add some sample tasks for demonstration (can be removed in production)
document.addEventListener('DOMContentLoaded', () => {
    // Only add sample data if no tasks exist
    if (taskManager.tasks.length === 0) {
        const sampleTasks = [
            {
                id: 1,
                title: "Complete CQP Practical Exam",
                description: "Finish all coding tasks for the CQP practical examination",
                priority: "high",
                dueDate: "2025-09-24",
                completed: false,
                createdAt: new Date().toISOString(),
                completedAt: null
            },
            {
                id: 2,
                title: "Review JavaScript Concepts",
                description: "Go through ES6 features, async/await, and DOM manipulation",
                priority: "medium",
                dueDate: "2025-09-25",
                completed: true,
                createdAt: new Date(Date.now() - 86400000).toISOString(), // Yesterday
                completedAt: new Date().toISOString()
            },
            {
                id: 3,
                title: "Setup GitHub Repository",
                description: "Create repository and push the task management system code",
                priority: "high",
                dueDate: "2025-09-24",
                completed: false,
                createdAt: new Date().toISOString(),
                completedAt: null
            }
        ];
        
        taskManager.tasks = sampleTasks;
        taskManager.taskIdCounter = 4;
        taskManager.saveToLocalStorage();
        taskManager.applyFilters();
        taskManager.updateStats();
    }
});