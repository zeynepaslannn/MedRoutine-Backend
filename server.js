const express = require('express');
const logger = require('./middleware/logger');
const { createTaskRouter } = require('./routes/tasks');

function createApp(options = {}) {
  const app = express();
  // Logger önce çalışır; hatalı JSON istekleri de kayda alınır.
  app.use(logger);
  app.use(express.json());

  app.get('/', (req, res) => {
    res.status(200).json({
      name: 'TaskFlow – Görev ve Proje Yönetim Sistemi API',
      message: 'TaskFlow REST API çalışıyor.',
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
    if (res.headersSent) return next(err);
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
      return res.status(400).json({ message: 'Request body must contain valid JSON.' });
    }
    return res.status(500).json({ message: 'Unexpected server error.' });
  });

  return app;
}

const app = createApp();
const PORT = Number(process.env.PORT) || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`TaskFlow API http://localhost:${PORT} adresinde çalışıyor.`);
  });
}

module.exports = { app, createApp };