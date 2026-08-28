"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Activity_1 = require("../models/Activity");
const router = (0, express_1.Router)();
// Get all activities
router.get('/', async (req, res) => {
    try {
        const activities = await Activity_1.Activity.find().populate('userId', 'name email');
        res.json(activities);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch activities' });
    }
});
// Get activities by user
router.get('/user/:userId', async (req, res) => {
    try {
        const activities = await Activity_1.Activity.find({ userId: req.params.userId }).sort({ date: -1 });
        res.json(activities);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch user activities' });
    }
});
// Create activity
router.post('/', async (req, res) => {
    try {
        const activity = new Activity_1.Activity(req.body);
        await activity.save();
        res.status(201).json({ message: 'Activity created', activityId: activity._id });
    }
    catch (error) {
        res.status(400).json({ error: 'Failed to create activity' });
    }
});
exports.default = router;
//# sourceMappingURL=activities.js.map