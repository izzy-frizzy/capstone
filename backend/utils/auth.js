import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Project from '../models/Project.js'

// Authentication: checks the JWT and sets req.user
// If the token is valid, we load that user into req.user so route handlers know who is asking.
export const protect = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    const { id } = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(id);
    if (!req.user) throw new Error();
    next();
  } catch {
    res.status(401).json({ message: 'Please log in again.' });
  }
};

// Authorization: loads req.project only if the logged-in user owns it.
// Returns 404 (not 403) so other people's projects are never revealed.
export const ownsProject = async (req, res, next) => {
  const project = mongoose.isValidObjectId(req.params.id) && (await Project.findById(req.params.id));
  if (!project || !project.owner.equals(req.user._id)) {
    return res.status(404).json({ message: 'Project not found' });
  }
  req.project = project;
  next();
};