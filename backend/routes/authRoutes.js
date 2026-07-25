const express = require('express');
const router = express.Router();
const User = require('../models/User');

/**
 * ROUTE: POST /api/auth/register
 * Summary: Handles account initialization and basic persistence.
 */
router.post('/register', async (req, res) => {
    try {
        const { username, password, role } = req.body;
        
        // Defensive check: Verifying existing data models
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.status(400).json({ message: "Username already exists." });
        }

        const newUser = new User({ username, password, role: role || 'user' });
        await newUser.save();
        
        res.status(201).json({ message: "User registered successfully!" });
    } catch (err) {
        // Coding Standard: Precise error catching and state containment
        res.status(500).json({ error: err.message });
    }
});

/**
 * ROUTE: POST /api/auth/login
 * Summary: Authenticates credentials and yields state management parameters to frontend.
 */
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });

        if (!user || user.password !== password) { // Simple check for quick tomorrow demo
            return res.status(401).json({ message: "Invalid credentials." });
        }

        // Return user data configuration to let React manage user view states
        res.status(200).json({
            message: "Authentication successful",
            user: {
                id: user._id,
                username: user.username,
                role: user.role,
                pantryInventory: user.pantryInventory
            }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;