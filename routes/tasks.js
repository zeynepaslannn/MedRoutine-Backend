const express = require('express');
const router = express.Router();

// Temporary in-memory data store for the training project.
// Data resets when the server restarts.
let tasks = [
  {
    id: 1,
    title: 'Morning skincare routine',
    description: 'Complete the personal morning care routine.',
    category: 'routine',
    scheduledTime: '08:00',
    priority: 'medium',
    status: 'pending',
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    title: 'Medication reminder',
    description: 'A reminder entered by the user. Follow the instructions on the prescription.',
    category: 'medication',
    scheduledTime: '21:00',
    priority: 'high',
    status: 'pending',
    createdAt: new Date().toISOString()
  }
];
let nextId = 3;

const validCategories = ['medication', 'routine', 'other'];
const validPriorities = ['low', 'medium', 'high'];
const validStatuses = ['pending', 'completed'];

// GET /tasks - list all tasks
router.get('/', (req, res) => {
  res.status(200).json({ count: tasks.length, data: tasks });
});

// GET /tasks/:id - get one task
router.get('/:id', (req, res) => {
  const task = tasks.find(item => item.id === Number(req.params.id));
  if (!task) return res.status(404).json({ message: 'Task not found.' });
  res.status(200).json({ data: task });
});

// POST /tasks - create a task
router.post('/', (req, res) => {
  const { title, description = '', category = 'other', scheduledTime = '', priority = 'medium' } = req.body;

  if (!title || typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ message: 'A non-empty title is required.' });
  }
  if (!validCategories.includes(category)) {
    return res.status(400).json({ message: `Category must be one of: ${validCategories.join(', ')}.` });
  }
  if (!validPriorities.includes(priority)) {
    return res.status(400).json({ message: `Priority must be one of: ${validPriorities.join(', ')}.` });
  }

  const newTask = {
    id: nextId++,
    title: title.trim(),
    description,
    category,
    scheduledTime,
    priority,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  tasks.push(newTask);
  res.status(201).json({ message: 'Task created successfully.', data: newTask });
});

// PUT /tasks/:id - update a task
router.put('/:id', (req, res) => {
  const task = tasks.find(item => item.id === Number(req.params.id));
  if (!task) return res.status(404).json({ message: 'Task not found.' });

  const allowedFields = ['title', 'description', 'category', 'scheduledTime', 'priority', 'status'];
  for (const field of allowedFields) {
    if (req.body[field] !== undefined) task[field] = req.body[field];
  }

  if (!task.title || !String(task.title).trim()) {
    return res.status(400).json({ message: 'Title cannot be empty.' });
  }
  if (!validCategories.includes(task.category)) {
    return res.status(400).json({ message: `Category must be one of: ${validCategories.join(', ')}.` });
  }
  if (!validPriorities.includes(task.priority)) {
    return res.status(400).json({ message: `Priority must be one of: ${validPriorities.join(', ')}.` });
  }
  if (!validStatuses.includes(task.status)) {
    return res.status(400).json({ message: `Status must be one of: ${validStatuses.join(', ')}.` });
  }

  res.status(200).json({ message: 'Task updated successfully.', data: task });
});

// DELETE /tasks/:id - delete a task
router.delete('/:id', (req, res) => {
  const index = tasks.findIndex(item => item.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Task not found.' });
  const deletedTask = tasks.splice(index, 1)[0];
  res.status(200).json({ message: 'Task deleted successfully.', data: deletedTask });
});

module.exports = router;