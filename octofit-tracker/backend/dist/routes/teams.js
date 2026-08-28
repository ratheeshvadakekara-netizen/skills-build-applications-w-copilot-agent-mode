"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Team_1 = require("../models/Team");
const router = (0, express_1.Router)();
// Get all teams
router.get('/', async (req, res) => {
    try {
        const teams = await Team_1.Team.find().populate('members', 'name email').populate('createdBy', 'name email');
        res.json(teams);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch teams' });
    }
});
// Get team by ID
router.get('/:id', async (req, res) => {
    try {
        const team = await Team_1.Team.findById(req.params.id).populate('members', 'name email').populate('createdBy', 'name email');
        if (!team)
            return res.status(404).json({ error: 'Team not found' });
        res.json(team);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch team' });
    }
});
// Create team
router.post('/', async (req, res) => {
    try {
        const team = new Team_1.Team(req.body);
        await team.save();
        res.status(201).json({ message: 'Team created', teamId: team._id });
    }
    catch (error) {
        res.status(400).json({ error: 'Failed to create team' });
    }
});
exports.default = router;
//# sourceMappingURL=teams.js.map