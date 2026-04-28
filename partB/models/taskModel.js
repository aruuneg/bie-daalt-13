const fs = require('fs/promises');
const path = require('path');
const { v4: uuidv4 } = require('crypto'); // Simulating UUID for older Node, or use Date.now()

const dataFile = path.join(__dirname, '..', 'data', 'tasks.json');

// Helper to init file
async function initFile() {
    try {
        await fs.access(dataFile);
    } catch {
        await fs.writeFile(dataFile, JSON.stringify([]));
    }
}
initFile();

async function getTasks(filters = {}) {
    const data = await fs.readFile(dataFile, 'utf8');
    let tasks = JSON.parse(data);

    if (filters.priority) {
        tasks = tasks.filter(t => t.priority === filters.priority);
    }
    if (filters.dueDate) {
        tasks = tasks.filter(t => t.dueDate === filters.dueDate);
    }
    return tasks;
}

async function getTaskById(id) {
    const tasks = await getTasks();
    return tasks.find(t => t.id === id);
}

async function createTask(taskData) {
    const tasks = await getTasks();
    const newTask = {
        id: Date.now().toString(),
        title: taskData.title,
        description: taskData.description || '',
        priority: taskData.priority || 'medium',
        dueDate: taskData.dueDate || null,
        completed: false,
        createdAt: new Date().toISOString()
    };
    tasks.push(newTask);
    await fs.writeFile(dataFile, JSON.stringify(tasks, null, 2));
    return newTask;
}

async function updateTask(id, updateData) {
    const tasks = await getTasks();
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) return null;

    tasks[index] = { ...tasks[index], ...updateData };
    await fs.writeFile(dataFile, JSON.stringify(tasks, null, 2));
    return tasks[index];
}

async function deleteTask(id) {
    const tasks = await getTasks();
    const filtered = tasks.filter(t => t.id !== id);
    if (tasks.length === filtered.length) return false;
    
    await fs.writeFile(dataFile, JSON.stringify(filtered, null, 2));
    return true;
}

module.exports = { getTasks, getTaskById, createTask, updateTask, deleteTask };
