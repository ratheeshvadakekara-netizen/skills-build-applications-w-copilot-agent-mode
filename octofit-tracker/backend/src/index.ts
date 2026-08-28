import express, { Express } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectDB } from './config/database';
import { getApiBaseUrl, getCorsOrigins } from './utils/env';
import usersRouter from './routes/users';
import teamsRouter from './routes/teams';
import activitiesRouter from './routes/activities';
import workoutsRouter from './routes/workouts';
import leaderboardRouter from './routes/leaderboard';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 8000;

// CORS configuration for Codespaces and localhost
const corsOptions = {
  origin: getCorsOrigins(),
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());

// Connect to MongoDB
connectDB();

// Health check endpoint
app.get('/api/health', (req, res) => {
  const apiUrl = getApiBaseUrl();
  res.json({
    status: 'OctoFit Tracker backend is running!',
    port: PORT,
    apiUrl,
    codespaceMode: !!process.env.CODESPACE_NAME,
  });
});

// API Routes
app.use('/api/users', usersRouter);
app.use('/api/teams', teamsRouter);
app.use('/api/activities', activitiesRouter);
app.use('/api/workouts', workoutsRouter);
app.use('/api/leaderboard', leaderboardRouter);

app.listen(PORT, () => {
  const apiUrl = getApiBaseUrl();
  console.log(`✅ Server running on ${apiUrl}`);
  console.log(`📍 Port: ${PORT}`);
  console.log(`🌐 CORS Origins: ${getCorsOrigins().join(', ')}`);
});
