import { Router } from 'express';
import Task from '../models/Task.js';
import { ownsProject } from '../utils/auth.js';

// Mounted at /api/projects/:id/tasks. mergeParams exposes :id from the parent router.
const router = Router({ mergeParams: true });

// Every task route runs the ownership check first, so a user can only reach tasks inside
// their own projects. After this line, req.project is guaranteed to be the user's project.
router.use(ownsProject); // only the project's owner gets past this line

// GET /api/projects/:id/tasks: all tasks in the project, oldest first.
router.get('/', async (req, res) => {
  res.json(await Task.find({ project: req.project._id }).sort('createdAt'));
});

// POST /api/projects/:id/tasks: add a task to the project.
// The project comes from the URL (already ownership-checked), never from the request body.
router.post('/', async (req, res) => {
  const { title, description, status } = req.body; // only these fields are read from the request
  res.status(201).json(await Task.create({ title, description, status, project: req.project._id }));
});

// PUT /api/projects/:id/tasks/:taskId: edit a task's title, description or status.
// Every field is optional: the status dropdown on the board sends only { status },
// and the fields left out of the request keep their current values.
router.put('/:taskId', async (req, res) => {
  const { title, description, status } = req.body;
  // The filter matches on the task ID AND the project, so a task from another project
  // can't be edited by putting its ID in this project's URL.
  const task = await Task.findOneAndUpdate(
    { _id: req.params.taskId, project: req.project._id }, // scoped to this project
    { title, description, status }, // fields left out of the request are ignored
    { returnDocument: 'after', runValidators: true } // return the updated task, and enforce the schema rules
  );
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json(task);
});

// DELETE /api/projects/:id/tasks/:taskId: remove a task (again scoped to this project).
router.delete('/:taskId', async (req, res) => {
  const task = await Task.findOneAndDelete({ _id: req.params.taskId, project: req.project._id });
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json({ message: 'Task deleted' });
});

export default router;