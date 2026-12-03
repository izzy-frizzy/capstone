import { Router } from 'express';
import Project from '../models/Project.js';
import Task from '../models/Task.js';
import { protect, ownsProject } from '../utils/auth.js';
import pick from '../utils/pick.js';
import taskRoutes from './TaskRoute.js';

const router = Router();
router.use(protect); // every route below needs a valid JWT

router.get('/', async (req, res) => {
  res.json(await Project.find({ owner: req.user._id }).sort('-createdAt'));
});

router.post('/', async (req, res) => {
  const data = pick(req.body, ['name', 'description']);
  res.status(201).json(await Project.create({ ...data, owner: req.user._id }));
});

router.get('/:id', ownsProject, (req, res) => res.json(req.project));

router.put('/:id', ownsProject, async (req, res) => {
  Object.assign(req.project, pick(req.body, ['name', 'description']));
  res.json(await req.project.save());
});

router.delete('/:id', ownsProject, async (req, res) => {
  await Task.deleteMany({ project: req.project._id });
  await req.project.deleteOne();
  res.json({ message: 'Project deleted' });
});

// Tasks (see routes/tasks.js)
router.use('/:id/tasks', taskRoutes);

export default router;