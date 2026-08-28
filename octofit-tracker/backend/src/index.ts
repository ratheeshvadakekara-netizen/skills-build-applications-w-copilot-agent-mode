import express, { Express } from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/database';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());

// Connect to MongoDB
connectDB();

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OctoFit Tracker backend is running!', port: PORT });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
