"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const cors_1 = __importDefault(require("cors"));
const database_1 = require("./config/database");
const env_1 = require("./utils/env");
const users_1 = __importDefault(require("./routes/users"));
const teams_1 = __importDefault(require("./routes/teams"));
const activities_1 = __importDefault(require("./routes/activities"));
const workouts_1 = __importDefault(require("./routes/workouts"));
const leaderboard_1 = __importDefault(require("./routes/leaderboard"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 8000;
// CORS configuration for Codespaces and localhost
const corsOptions = {
    origin: (0, env_1.getCorsOrigins)(),
    credentials: true,
};
app.use((0, cors_1.default)(corsOptions));
app.use(express_1.default.json());
// Connect to MongoDB
(0, database_1.connectDB)();
// Health check endpoint
app.get('/api/health', (req, res) => {
    const apiUrl = (0, env_1.getApiBaseUrl)();
    res.json({
        status: 'OctoFit Tracker backend is running!',
        port: PORT,
        apiUrl,
        codespaceMode: !!process.env.CODESPACE_NAME,
    });
});
// API Routes
app.use('/api/users', users_1.default);
app.use('/api/teams', teams_1.default);
app.use('/api/activities', activities_1.default);
app.use('/api/workouts', workouts_1.default);
app.use('/api/leaderboard', leaderboard_1.default);
app.listen(PORT, () => {
    const apiUrl = (0, env_1.getApiBaseUrl)();
    console.log(`✅ Server running on ${apiUrl}`);
    console.log(`📍 Port: ${PORT}`);
    console.log(`🌐 CORS Origins: ${(0, env_1.getCorsOrigins)().join(', ')}`);
});
//# sourceMappingURL=index.js.map