# OctoFit Tracker - API Hosting Configuration

## Overview
OctoFit Tracker backend supports both **GitHub Codespaces** and **local development** environments with automatic API URL detection.

## Backend API Configuration

### Environment Variables
- **PORT**: Backend server port (default: 8000)
- **MONGODB_URI**: MongoDB connection string (default: mongodb://localhost:27017/octofit_db)
- **CODESPACE_NAME**: Automatically set by GitHub Codespaces

### API URL Resolution

#### Local Development
```
API URL: http://localhost:8000
CORS Origins:
  - http://localhost:3000
  - http://localhost:5173
```

#### GitHub Codespaces
```
API URL: https://{CODESPACE_NAME}-8000.app.github.dev
CORS Origins:
  - https://{CODESPACE_NAME}-3000.app.github.dev (for backend)
  - https://{CODESPACE_NAME}-5173.app.github.dev (for frontend)
  - Plus localhost fallbacks
```

## API Endpoints

### Health Check
```bash
GET /api/health
```
Returns API status, port, URL, and Codespaces mode.

**Response:**
```json
{
  "status": "OctoFit Tracker backend is running!",
  "port": 8000,
  "apiUrl": "http://localhost:8000",
  "codespaceMode": false
}
```

### Users API
```bash
GET    /api/users              # Get all users
GET    /api/users/:id          # Get user by ID
POST   /api/users              # Create new user
```

### Teams API
```bash
GET    /api/teams              # Get all teams
GET    /api/teams/:id          # Get team by ID
POST   /api/teams              # Create new team
```

### Activities API
```bash
GET    /api/activities              # Get all activities
GET    /api/activities/user/:userId  # Get user activities
POST   /api/activities              # Create activity
```

### Workouts API
```bash
GET    /api/workouts               # Get all workouts
GET    /api/workouts/user/:userId   # Get user workouts
POST   /api/workouts               # Create workout
PUT    /api/workouts/:id           # Update workout
```

### Leaderboard API
```bash
GET    /api/leaderboard        # Get top 10 users by calories
```

## Testing the API

### Prerequisites
- Node.js 20+ installed
- MongoDB running on localhost:27017 (or configured via MONGODB_URI)
- Backend dependencies installed: `npm install`

### Start Backend Server
```bash
# Development mode (with hot reload)
npm run dev

# Production build
npm run build
npm start
```

### Test Endpoints

#### Using PowerShell (Windows)
```powershell
.\test-api.ps1
```

#### Using Bash (macOS/Linux)
```bash
chmod +x test-api.sh
./test-api.sh
```

#### Manual cURL Tests
```bash
# Health check
curl http://localhost:8000/api/health

# Get all users
curl http://localhost:8000/api/users

# Get all activities
curl http://localhost:8000/api/activities

# Get leaderboard
curl http://localhost:8000/api/leaderboard
```

## Environment Configuration

### .env File (Backend)
```
PORT=8000
MONGODB_URI=mongodb://localhost:27017/octofit_db
NODE_ENV=development
```

### .env File (Frontend)
```
VITE_API_BASE_URL=http://localhost:8000
```

## CORS Configuration
CORS is automatically configured based on the environment:
- In **local development**: Allows localhost:3000 and localhost:5173
- In **Codespaces**: Allows all Codespaces frontend ports plus localhost fallbacks

## Deployment

### To GitHub Codespaces
1. Push changes to `build-octofit-app` branch
2. Create a Codespace from the branch
3. MongoDB and environment variables are automatically configured
4. API will be accessible at: `https://{CODESPACE_NAME}-8000.app.github.dev`

### To Production
Update environment variables:
- Set `MONGODB_URI` to production MongoDB instance
- Configure `NODE_ENV=production`
- Set `PORT` as needed (cloud platform specific)
