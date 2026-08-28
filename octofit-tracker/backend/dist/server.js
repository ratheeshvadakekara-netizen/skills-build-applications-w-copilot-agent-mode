"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const cors_1 = __importDefault(require("cors"));
const database_1 = require("./config/database");
const seed_1 = require("./scripts/seed");
const users_1 = __importDefault(require("./routes/users"));
const teams_1 = __importDefault(require("./routes/teams"));
const activities_1 = __importDefault(require("./routes/activities"));
const workouts_1 = __importDefault(require("./routes/workouts"));
const leaderboard_1 = __importDefault(require("./routes/leaderboard"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 8000;
// Build API URL with CODESPACE_NAME when available
let API_URL;
if (process.env.CODESPACE_NAME) {
    // Use Codespaces URL format: https://$CODESPACE_NAME-8000.app.github.dev
    API_URL = `https://${process.env.CODESPACE_NAME}-8000.app.github.dev`;
}
else {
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
app.use((0, cors_1.default)(corsOptions));
app.use(express_1.default.json());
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
app.use('/api/users', users_1.default);
app.use('/api/teams', teams_1.default);
app.use('/api/activities', activities_1.default);
app.use('/api/workouts', workouts_1.default);
app.use('/api/leaderboard', leaderboard_1.default);
// Connect to MongoDB and start server
(async () => {
    try {
        await (0, database_1.connectDB)();
        // Seed database in development mode
        if (process.env.NODE_ENV === 'development') {
            console.log('🌱 Seeding database with test data...');
            await (0, seed_1.seedDatabase)(false); // false = don't disconnect after seeding
        }
        app.listen(PORT, () => {
            console.log(`✅ Server running on ${API_URL}`);
            console.log(`📍 Port: ${PORT}`);
            console.log(`🌐 Codespaces Mode: ${!!process.env.CODESPACE_NAME}`);
            console.log(`🌐 CORS Origins: ${corsOrigins.join(', ')}`);
        });
    }
    catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
})();
//# sourceMappingURL=server.js.map