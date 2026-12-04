import { Router } from 'express';
import Task from '../models/Task.js';
import { ownsProject } from '../utils/auth.js';

// Mounted at /api/projects/:id/tasks. mergeParams exposes :id from the parent router.
const router = Router({ mergeParams: true });
router.use(ownsProject); // only the project's owner gets past this line

// GET /api/projects/:id/tasks: all tasks in the project, oldest first.
router.get('/', async (req, res) => {
  res.json(await Task.find({ project: req.project._id }).sort('createdAt'));
});

// POST /api/projects/:id/tasks: add a task to the project.
router.post('/', async (req, res) => {
  const { title, description, status } = req.body; // only these fields are read from the request
  res.status(201).json(await Task.create({ title, description, status, project: req.project._id }));
});

// PUT /api/projects/:id/tasks/:taskId: edit a task's title, description or status.
router.put('/:taskId', async (req, res) => {
  const { title, description, status } = req.body;
  const task = await Task.findOneAndUpdate(
    { _id: req.params.taskId, project: req.project._id }, // scoped to this project
    { title, description, status }, // fields left out of the request are ignored
    { new: true, runValidators: true }
  );
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json(task);
});

// DELETE /api/projects/:id/tasks/:taskId: remove a task 
router.delete('/:taskId', async (req, res) => {
  const task = await Task.findOneAndDelete({ _id: req.params.taskId, project: req.project._id });
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json({ message: 'Task deleted' });
});

export default router;