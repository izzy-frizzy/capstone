import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import userRoutes from './routes/userRoute.js';
import projectRoutes from './routes/projectRoute.js';

const app = express();
app.use(cors({ origin: 'http://localhost:5173'}));
app.use(express.json());

app.use('/api/auth', userRoutes);
app.use('/api/projects', projectRoutes);

// One error handler for everything (Express 5 forwards async errors here automatically)
app.use((err, req, res, next) => {
  let status = 500;
  let message = 'Something went wrong on our end.';
  if (err.name === 'ValidationError') [status, message] = [400, Object.values(err.errors).map((e) => e.message).join('. ')];
  else if (err.name === 'CastError') [status, message] = [400, 'Invalid ID'];
  else if (err.code === 11000) [status, message] = [409, 'That email is already registered'];
  else console.error(err);
  res.status(status).json({ message });
});

await mongoose.connect(process.env.MONGO_URI);
app.listen(process.env.PORT || 5000, () => console.log('API running'));