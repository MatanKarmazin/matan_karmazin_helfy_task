import { Router } from 'express';
import { validateTask } from '../middleware/validateTask.js';

const router = Router();
const tasks = [];
let nextId = 1;

function findTask(req, res, next) {
  const id = Number(req.params.id);
  if (!/^\d+$/.test(req.params.id) || !Number.isSafeInteger(id) || id < 1) {
    return res.status(400).json({ error: 'Task ID must be a positive integer' });
  }
  const index = tasks.findIndex(task => task.id === id);
  if (index === -1) return res.status(404).json({ error: 'Task not found' });
  req.taskIndex = index;
  next();
}

router.get('/', (req, res) => {
  res.json(tasks);
});

router.post('/', validateTask, (req, res) => {
  const { title, description, priority } = req.taskInput;
  const task = {
    id: nextId++,
    title,
    description,
    completed: false,
    createdAt: new Date(),
    priority
  };
  tasks.push(task);
  res.status(201).json(task);
});

router.put('/:id', findTask, validateTask, (req, res) => {
  const task = tasks[req.taskIndex];
  const { title, description, priority, completed } = req.taskInput;
  Object.assign(task, { title, description, priority });
  if (completed !== undefined) task.completed = completed;
  res.json(task);
});

router.delete('/:id', findTask, (req, res) => {
  tasks.splice(req.taskIndex, 1);
  res.status(204).end();
});

router.patch('/:id/toggle', findTask, (req, res) => {
  const task = tasks[req.taskIndex];
  task.completed = !task.completed;
  res.json(task);
});

export default router;
