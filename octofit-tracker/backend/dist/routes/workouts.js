"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Workout_1 = require("../models/Workout");
const router = (0, express_1.Router)();
// Get all workouts
router.get('/', async (req, res) => {
    try {
        const workouts = await Workout_1.Workout.find().populate('userId', 'name email').populate('teamId', 'name');
        res.json(workouts);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch workouts' });
    }
});
// Get workouts by user
router.get('/user/:userId', async (req, res) => {
    try {
        const workouts = await Workout_1.Workout.find({ userId: req.params.userId }).sort({ date: -1 });
        res.json(workouts);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch user workouts' });
    }
});
// Create workout
router.post('/', async (req, res) => {
    try {
        const workout = new Workout_1.Workout(req.body);
        await workout.save();
        res.status(201).json({ message: 'Workout created', workoutId: workout._id });
    }
    catch (error) {
        res.status(400).json({ error: 'Failed to create workout' });
    }
});
// Update workout
router.put('/:id', async (req, res) => {
    try {
        const workout = await Workout_1.Workout.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json({ message: 'Workout updated', workout });
    }
    catch (error) {
        res.status(400).json({ error: 'Failed to update workout' });
    }
});
exports.default = router;
//# sourceMappingURL=workouts.js.map