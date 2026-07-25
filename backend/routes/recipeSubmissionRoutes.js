// backend/routes/recipeSubmissionRoutes.js
const express = require('express');
const router = express.Router();
const Recipe = require('../models/Recipe');

// 1. PUBLIC / USER ENDPOINT: Submit a new recipe for review
router.post('/submit', async (req, res) => {
  try {
    const { title, ingredients, instructions, submittedBy } = req.body;

    const newSubmission = new Recipe({
      title,
      ingredients,
      instructions,
      submittedBy: submittedBy || 'Community Member',
      status: 'pending' // Explicitly set to pending
    });

    await newSubmission.save();
    res.status(201).json({ 
      message: 'Recipe submitted successfully! It will appear once approved by an admin.' 
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to submit recipe', details: err.message });
  }
});

// 2. ADMIN ENDPOINT: Fetch all pending recipes
router.get('/pending', async (req, res) => {
  try {
    const pendingRecipes = await Recipe.find({ status: 'pending' });
    res.json(pendingRecipes);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch pending recipes' });
  }
});

// 3. ADMIN ENDPOINT: Approve a recipe
router.put('/approve/:id', async (req, res) => {
  try {
    const approvedRecipe = await Recipe.findByIdAndUpdate(
      req.params.id, 
      { status: 'approved' }, 
      { new: true }
    );
    res.json({ message: 'Recipe approved successfully!', recipe: approvedRecipe });
  } catch (err) {
    res.status(500).json({ error: 'Failed to approve recipe' });
  }
});

// 4. ADMIN ENDPOINT: Reject/Delete a submission
router.delete('/reject/:id', async (req, res) => {
  try {
    await Recipe.findByIdAndDelete(req.params.id);
    res.json({ message: 'Submission rejected and removed.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to reject submission' });
  }
});

module.exports = router;