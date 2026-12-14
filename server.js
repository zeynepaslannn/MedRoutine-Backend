const express = require('express');
const logger = require('./middleware/logger');
const taskRoutes = require('./routes/tasks');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Welcome to MedRoutine API',
    description: 'A simple API for medication reminders and daily routine tasks.',
    endpoints: {
      tasks: '/tasks'
    }
  });
});

app.use('/tasks', taskRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Endpoint not found.' });
});

app.listen(PORT, () => {
  console.log(`MedRoutine API is running at http://localhost:${PORT}`);
});