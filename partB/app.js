const express = require('express');
const app = express();
const taskController = require('./controllers/taskController');

app.use(express.json());

app.get('/tasks', taskController.listTasks);
app.post('/tasks', taskController.createTask);
app.put('/tasks/:id', taskController.updateTask);
app.patch('/tasks/:id/complete', taskController.markComplete);
app.delete('/tasks/:id', taskController.deleteTask);

module.exports = app;
