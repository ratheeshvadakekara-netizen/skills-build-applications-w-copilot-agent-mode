import express, { Express } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectDB } from './config/database';
import { seedDatabase } from './scripts/seed';
import usersRouter from './routes/users';
import teamsRouter from './routes/teams';
import activitiesRouter from './routes/activities';
import workoutsRouter from './routes/workouts';
import leaderboardRouter from './routes/leaderboard';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 8000;

// Build API URL with CODESPACE_NAME when available
let API_URL: string;
if (process.env.CODESPACE_NAME) {
  // Use Codespaces URL format: https://$CODESPACE_NAME-8000.app.github.dev
  API_URL = `https://${process.env.CODESPACE_NAME}-8000.app.github.dev`;
} else {
  // Fallback to localhost
  API_URL = `http://localhost:${PORT}`;
}

// CORS configuration for Codespaces and localhost
const corsOrigins = ['http://localhost:3000', 'http://localhost:5173'];

if (process.env.CODESPACE_NAME) {
  corsOrigins.push(`https://${process.env.CODESPACE_NAME}-3000.app.github.dev`);
  corsOrigins.push(`https://${process.env.CODESPACE_NAME}-5173.app.github.dev`);
}

const corsOptions = {
  origin: corsOrigins,
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OctoFit Tracker backend is running!',
    port: PORT,
    apiUrl: API_URL,
    codespaceMode: !!process.env.CODESPACE_NAME,
    codespaceUrl: process.env.CODESPACE_NAME ? `https://${process.env.CODESPACE_NAME}-8000.app.github.dev` : null,
  });
});

// API Routes
app.use('/api/users', usersRouter);
app.use('/api/teams', teamsRouter);
app.use('/api/activities', activitiesRouter);
app.use('/api/workouts', workoutsRouter);
app.use('/api/leaderboard', leaderboardRouter);

// Connect to MongoDB and start server
(async () => {
  try {
    await connectDB();
    
    // Seed database in development mode
    if (process.env.NODE_ENV === 'development') {
      console.log('🌱 Seeding database with test data...');
      await seedDatabase(false); // false = don't disconnect after seeding
    }
    
    app.listen(PORT, () => {
      console.log(`✅ Server running on ${API_URL}`);
      console.log(`📍 Port: ${PORT}`);
      console.log(`🌐 Codespaces Mode: ${!!process.env.CODESPACE_NAME}`);
      console.log(`🌐 CORS Origins: ${corsOrigins.join(', ')}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
})();
