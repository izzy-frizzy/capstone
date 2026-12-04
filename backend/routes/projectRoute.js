import { Router } from 'express';
import Project from '../models/Project.js';
import Task from '../models/Task.js';
import { protect, ownsProject } from '../utils/auth.js';
import taskRoutes from './TaskRoute.js';

const router = Router();
router.use(protect); // every route below needs a valid JWT

router.get('/', async (req, res) => {
  res.json(await Project.find({ owner: req.user._id }).sort('-createdAt'));
});

router.post('/', async (req, res) => {
  const { name, description } = req.body; // only these fields are read from the request
  res.status(201).json(await Project.create({ name, description, owner: req.user._id }));
});

router.get('/:id', ownsProject, (req, res) => res.json(req.project));

router.put('/:id', ownsProject, async (req, res) => {
  const { name, description } = req.body;
  res.json(await Project.findByIdAndUpdate(req.project._id, { name, description }, { new: true, runValidators: true }));
});

router.delete('/:id', ownsProject, async (req, res) => {
  await Task.deleteMany({ project: req.project._id });
  await req.project.deleteOne();
  res.json({ message: 'Project deleted' });
});

// Tasks (see routes/tasks.js)
router.use('/:id/tasks', taskRoutes);

export default router;