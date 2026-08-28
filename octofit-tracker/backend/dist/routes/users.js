"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const User_1 = require("../models/User");
const router = (0, express_1.Router)();
// Get all users
router.get('/', async (req, res) => {
    try {
        const users = await User_1.User.find().select('-password');
        res.json(users);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch users' });
    }
});
// Get user by ID
router.get('/:id', async (req, res) => {
    try {
        const user = await User_1.User.findById(req.params.id).select('-password');
        if (!user)
            return res.status(404).json({ error: 'User not found' });
        res.json(user);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch user' });
    }
});
// Create user
router.post('/', async (req, res) => {
    try {
        const user = new User_1.User(req.body);
        await user.save();
        res.status(201).json({ message: 'User created', userId: user._id });
    }
    catch (error) {
        res.status(400).json({ error: 'Failed to create user' });
    }
});
exports.default = router;
//# sourceMappingURL=users.js.map