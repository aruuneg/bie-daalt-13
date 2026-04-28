const TaskModel = require('../models/taskModel');

exports.listTasks = async (req, res) => {
    try {
        const { priority, dueDate } = req.query;
        const tasks = await TaskModel.getTasks({ priority, dueDate });
        res.status(200).json(tasks);
    } catch (err) {
        res.status(500).json({ error: 'Failed to retrieve tasks' });
    }
};

exports.createTask = async (req, res) => {
    try {
        if (!req.body.title) {
            return res.status(400).json({ error: 'Title is required' });
        }
        const task = await TaskModel.createTask(req.body);
        res.status(201).json(task);
    } catch (err) {
        res.status(500).json({ error: 'Failed to create task' });
    }
};

exports.updateTask = async (req, res) => {
    try {
        const task = await TaskModel.updateTask(req.params.id, req.body);
        if (!task) return res.status(404).json({ error: 'Task not found' });
        res.status(200).json(task);
    } catch (err) {
        res.status(500).json({ error: 'Failed to update task' });
    }
};

exports.markComplete = async (req, res) => {
    try {
        const task = await TaskModel.updateTask(req.params.id, { completed: true });
        if (!task) return res.status(404).json({ error: 'Task not found' });
        res.status(200).json(task);
    } catch (err) {
        res.status(500).json({ error: 'Failed to complete task' });
    }
};

exports.deleteTask = async (req, res) => {
    try {
        const success = await TaskModel.deleteTask(req.params.id);
        if (!success) return res.status(404).json({ error: 'Task not found' });
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete task' });
    }
};
