const express = require('express');

const validPriorities = ['low', 'medium', 'high'];
const validStatuses = ['pending', 'in_progress', 'completed'];

const sampleTasks = [
  {
    id: 1,
    title: 'Prepare API endpoint documentation',
    description: 'Document the request and response examples for the task endpoints.',
    priority: 'high',
    assignee: 'Can Yilmaz',
    status: 'in_progress',
    createdAt: '2026-12-10T09:00:00.000Z',
    updatedAt: '2026-12-11T10:30:00.000Z'
  },
  {
    id: 2,
    title: 'Review project requirements',
    description: 'Check the required deliverables and confirm the project scope with the team.',
    priority: 'medium',
    assignee: 'Can Yilmaz',
    status: 'pending',
    createdAt: '2026-12-10T09:15:00.000Z',
    updatedAt: '2026-12-10T09:15:00.000Z'
  },
  {
    id: 3,
    title: 'Prepare test scenarios',
    description: 'Create positive and negative test cases for all CRUD endpoints.',
    priority: 'low',
    assignee: 'Elif Demir',
    status: 'completed',
    createdAt: '2026-12-09T13:00:00.000Z',
    updatedAt: '2026-12-12T15:45:00.000Z'
  }
];

function validateTask(input, { partial = false } = {}) {
  const errors = [];
  const required = ['title', 'description', 'priority', 'assignee'];

  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return ['Request body must be a JSON object.'];
  }

  if (!partial) {
    for (const field of required) {
      if (input[field] === undefined || input[field] === null || input[field] === '') {
        errors.push(`${field} is required.`);
      }
    }
  }

  if (input.title !== undefined && (typeof input.title !== 'string' || !input.title.trim())) {
    errors.push('title must be a non-empty string.');
  }
  if (input.description !== undefined && (typeof input.description !== 'string' || !input.description.trim())) {
    errors.push('description must be a string.');
  }
  if (input.priority !== undefined && !validPriorities.includes(input.priority)) {
    errors.push(`priority must be one of: ${validPriorities.join(', ')}.`);
  }
  if (input.assignee !== undefined && (typeof input.assignee !== 'string' || !input.assignee.trim())) {
    errors.push('assignee must be a non-empty string.');
  }
  if (input.status !== undefined && !validStatuses.includes(input.status)) {
    errors.push(`status must be one of: ${validStatuses.join(', ')}.`);
  }

  const allowedFields = ['title', 'description', 'priority', 'assignee', 'status'];
  const unsupported = Object.keys(input).filter(field => !allowedFields.includes(field));
  if (unsupported.length) errors.push(`Unsupported field(s): ${unsupported.join(', ')}.`);

  return errors;
}

function createTaskRouter(initialTasks = sampleTasks) {
  const router = express.Router();
  let tasks = initialTasks.map(task => ({ ...task }));
  let nextId = tasks.reduce((max, task) => Math.max(max, task.id), 0) + 1;

  function parseId(req, res) {
    const id = Number(req.params.id);
    if (!/^\\d+$/.test(req.params.id) || !Number.isSafeInteger(id) || id <= 0) {
      res.status(400).json({ message: 'Task ID must be a positive integer.' });
      return null;
    }
    return id;
  }

  // GET /tasks - list all tasks.
  router.get('/', (req, res) => {
    res.status(200).json({ count: tasks.length, data: tasks });
  });

  // GET /tasks/:id - return one task by ID.
  router.get('/:id', (req, res) => {
    const id = parseId(req, res);
    if (id === null) return;
    const task = tasks.find(item => item.id === id);
    if (!task) return res.status(404).json({ message: 'Task not found.' });
    return res.status(200).json({ data: task });
  });

  // POST /tasks - create a task and assign it to a team member.
  router.post('/', (req, res) => {
    const errors = validateTask(req.body);
    if (errors.length) return res.status(400).json({ message: 'Validation failed.', errors });

    const now = new Date().toISOString();
    const newTask = {
      id: nextId++,
      title: req.body.title.trim(),
      description: req.body.description.trim(),
      priority: req.body.priority,
      assignee: req.body.assignee.trim(),
      status: req.body.status || 'pending',
      createdAt: now,
      updatedAt: now
    };
    tasks.push(newTask);
    return res.status(201).json({ message: 'Task created successfully.', data: newTask });
  });

  // PUT /tasks/:id - update one or more task fields.
  router.put('/:id', (req, res) => {
    const id = parseId(req, res);
    if (id === null) return;
    const index = tasks.findIndex(item => item.id === id);
    if (index === -1) return res.status(404).json({ message: 'Task not found.' });

    const errors = validateTask(req.body, { partial: true });
    if (errors.length) return res.status(400).json({ message: 'Validation failed.', errors });
    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({ message: 'At least one field must be provided for update.' });
    }

    const current = tasks[index];
    const updated = { ...current, ...req.body, updatedAt: new Date().toISOString() };
    if (updated.title !== undefined) updated.title = updated.title.trim();
    if (updated.description !== undefined) updated.description = updated.description.trim();
    if (updated.assignee !== undefined) updated.assignee = updated.assignee.trim();
    tasks[index] = updated;
    return res.status(200).json({ message: 'Task updated successfully.', data: updated });
  });

  // DELETE /tasks/:id - remove one task.
  router.delete('/:id', (req, res) => {
    const id = parseId(req, res);
    if (id === null) return;
    const index = tasks.findIndex(item => item.id === id);
    if (index === -1) return res.status(404).json({ message: 'Task not found.' });
    const [deletedTask] = tasks.splice(index, 1);
    return res.status(200).json({ message: 'Task deleted successfully.', data: deletedTask });
  });

  return router;
}

module.exports = { createTaskRouter, sampleTasks, validateTask };