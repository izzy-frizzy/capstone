import { Router } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { protect } from '../utils/auth.js';

const router = Router();

// Builds a login token and sends it back with the user's public details.
// The token is a signed JWT containing the user's ID. The client stores it and sends it
const sendToken = (res, status, user) => {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '2h' });
  res.status(status).json({ token, user: { _id: user._id, name: user.name, email: user.email } });
};

// POST /api/auth/register: create an account and log the user
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  sendToken(res, 201, await User.create({ name, email, password }));
});

// POST /api/auth/login: check the credentials and return a token.
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: String(email).toLowerCase() }).select('+password');
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }
  sendToken(res, 200, user);
});

// GET /api/auth/me: returns the logged-in user.
// The client calls this when the page loads to check whether a saved token is still valid.
router.get('/me', protect, (req, res) => {
  const { _id, name, email } = req.user;
  res.json({ user: { _id, name, email } });
});

export default router;