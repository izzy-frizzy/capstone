import { Router } from 'express';
import Task from '../models/Task.js';
import { ownsProject } from '../utils/auth.js';

// Mounted at /api/projects/:id/tasks. mergeParams exposes :id from the parent router.
const router = Router({ mergeParams: true });
router.use(ownsProject); // only the project's owner gets past this line

router.get('/', async (req, res) => {
  res.json(await Task.find({ project: req.project._id }).sort('createdAt'));
});

router.post('/', async (req, res) => {
  const { title, description, status } = req.body; // only these fields are read from the request
  res.status(201).json(await Task.create({ title, description, status, project: req.project._id }));
});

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

router.delete('/:taskId', async (req, res) => {
  const task = await Task.findOneAndDelete({ _id: req.params.taskId, project: req.project._id });
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json({ message: 'Task deleted' });
});

export default router;