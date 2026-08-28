"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Activity_1 = require("../models/Activity");
const router = (0, express_1.Router)();
// Get leaderboard - users by total calories burned
router.get('/', async (req, res) => {
    try {
        const leaderboard = await Activity_1.Activity.aggregate([
            {
                $group: {
                    _id: '$userId',
                    totalCalories: { $sum: '$calories' },
                    totalActivities: { $sum: 1 },
                    totalDistance: { $sum: { $ifNull: ['$distance', 0] } },
                },
            },
            { $sort: { totalCalories: -1 } },
            { $limit: 10 },
            {
                $lookup: {
                    from: 'users',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'user',
                },
            },
        ]);
        const leaderboardWithDetails = await Promise.all(leaderboard.map(async (entry) => ({
            rank: leaderboard.indexOf(entry) + 1,
            user: entry.user[0],
            totalCalories: entry.totalCalories,
            totalActivities: entry.totalActivities,
            totalDistance: entry.totalDistance,
        })));
        res.json(leaderboardWithDetails);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch leaderboard' });
    }
});
exports.default = router;
//# sourceMappingURL=leaderboard.js.map