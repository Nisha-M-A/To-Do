const express = require('express');
const app = express(); 
const path = require('node:path');
const bodyParser = require('body-parser');
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
let tasks = [];
let i = 0;
app.get('/tasks', (req, res) => {
    res.json(tasks);
});
app.post('/tasks', (req, res) => {
    const task = req.body.task;
    if (!task) {
        return res.status(400).json({ msg: 'please enter the task' });
    }
    i += 1;
    const t = { id: i + 1, text: task };
    tasks.push(t);
    res.json(t);
});
app.delete('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = tasks.findIndex(t1 => t1.id === id)
    if (index === -1) {
        return res.status(404).json({ msg: 'no such task' });
    }
    tasks.splice(index, 1);
    res.status(200).json({msg:'deleted successfully'});

});
app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
