require('dotenv').config();
const express = require('express');
const TodoService = require('./services/TodoService');
const PostgresRepo = require('./repos/PostgresRepo');

const app = express();
app.use(express.json());

const repo = new PostgresRepo();
const todoService = new TodoService(repo);

app.get('/todos', async (req, res) => {
  const todos = await todoService.list();
  res.json(todos);
});

app.get('/todos/:id', async (req, res) => {
  const todo = await todoService.getById(parseInt(req.params.id));
  if (!todo) return res.status(404).json({ error: 'Not found' });
  res.json(todo);
});

app.post('/todos', async (req, res) => {
  const todo = await todoService.create(req.body);
  res.status(201).json(todo);
});

app.put('/todos/:id', async (req, res) => {
  const todo = await todoService.update(parseInt(req.params.id), req.body);
  if (!todo) return res.status(404).json({ error: 'Not found' });
  res.json(todo);
});

app.delete('/todos/:id', async (req, res) => {
  await todoService.delete(parseInt(req.params.id));
  res.status(204).send();
});

const PORT = process.env.PORT || 3000;

setTimeout(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}, 2000);