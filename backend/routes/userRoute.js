import { Router } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { protect } from '../utils/auth.js';

const router = Router();

const sendToken = (res, status, user) => {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.status(status).json({ token, user: { _id: user._id, name: user.name, email: user.email } });
};

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  sendToken(res, 201, await User.create({ name, email, password }));
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: String(email).toLowerCase() }).select('+password');
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }
  sendToken(res, 200, user);
});

router.get('/me', protect, (req, res) => {
  const { _id, name, email } = req.user;
  res.json({ user: { _id, name, email } });
});

export default router;