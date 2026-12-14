const express = require('express');
const logger = require('./middleware/logger');
const { createTaskRouter } = require('./routes/tasks');

function createApp(options = {}) {
  const app = express();
  app.use(express.json());
  app.use(logger);

  app.get('/', (req, res) => {
    res.status(200).json({
      name: 'TaskFlow - Team Task Management API',
      message: 'The TaskFlow REST API is running.',
      endpoints: {
        createTask: 'POST /tasks',
        listTasks: 'GET /tasks',
        getTask: 'GET /tasks/:id',
        updateTask: 'PUT /tasks/:id',
        deleteTask: 'DELETE /tasks/:id'
      }
    });
  });

  app.use('/tasks', createTaskRouter(options.initialTasks));

  app.use((req, res) => {
    res.status(404).json({ message: 'Endpoint not found.' });
  });

  app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
      return res.status(400).json({ message: 'Request body must contain valid JSON.' });
    }
    return next(err);
  });

  return app;
}

const app = createApp();
const PORT = Number(process.env.PORT) || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`TaskFlow API is running at http://localhost:${PORT}`);
  });
}

module.exports = { app, createApp };