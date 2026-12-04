import { Router } from 'express';
import Project from '../models/Project.js';
import Task from '../models/Task.js';
import { protect, ownsProject } from '../utils/auth.js';
import taskRoutes from './TaskRoute.js';

const router = Router();
router.use(protect); // every route below needs a valid JWT

// GET /api/projects: the dashboard list. Filtering by owner means a user only ever
// sees their own projects. Newest first.
router.get('/', async (req, res) => {
  res.json(await Project.find({ owner: req.user._id }).sort('-createdAt'));
});

// POST /api/projects: create a project.
// user and is never read from the body, so nobody can create a project in someone else's name.
router.post('/', async (req, res) => {
  const { name, description } = req.body; // only these fields are read from the request
  res.status(201).json(await Project.create({ name, description, owner: req.user._id }));
});

// GET /api/projects/:id: one project's details.
// `ownsProject` already loaded it (or returned 404), so we just send it back.
router.get('/:id', ownsProject, (req, res) => res.json(req.project));

// PUT /api/projects/:id: edit name and description.
// { new: true } returns the updated project instead of the old one.
// { runValidators: true } applies the schema rules (length limits, required name) to updates too.
router.put('/:id', ownsProject, async (req, res) => {
  const { name, description } = req.body;
  res.json(await Project.findByIdAndUpdate(req.project._id, { name, description }, { new: true, runValidators: true }));
});

// DELETE /api/projects/:id: delete the project and everything in it.
router.delete('/:id', ownsProject, async (req, res) => {
  await Task.deleteMany({ project: req.project._id });
  await req.project.deleteOne();
  res.json({ message: 'Project deleted' });
});

// Tasks (see routes/tasks.js)
router.use('/:id/tasks', taskRoutes);

export default router;