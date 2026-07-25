const express = require('express');
const router = express.Router();
const Recipe = require('../models/Recipe'); // Capitalization must match your model filename exactly

// ==========================================
// 1. READ: FETCH ALL RECIPES IN DATABASE
// ==========================================
router.get('/', async (req, res) => {
  try {
    console.log("🔍 Fetching recipe catalog from cluster storage...");
    const recipes = await Recipe.find({}).sort({ createdAt: -1 }); // Newest items display first
    res.json(recipes);
  } catch (err) {
    console.error("❌ CRITICAL RECIPE FETCH ERROR:", err);
    res.status(500).json({ message: "Failed to pull recipe list configurations from database cluster." });
  }
});

// ==========================================
// 2. CREATE: PUBLISH NEW CUSTOM RECIPE
// ==========================================
router.post('/add', async (req, res) => {
  try {
    const { title, time, ingredients, instructions } = req.body;

    console.log("📥 Incoming Recipe Payload Received:", req.body);

    // Strict validation tracking
    if (!title || !ingredients || !instructions) {
      console.warn("⚠️ Recipe submission dropped: Missing primary attributes.");
      return res.status(400).json({ message: "Required schema properties (Title, Ingredients, Instructions) are missing." });
    }

    // Bulletproof array handling: Ensures ingredients are stored as a clean array of lowercase strings
    const formattedIngredients = Array.isArray(ingredients)
      ? ingredients.map(i => i.toLowerCase().trim())
      : ingredients.split(',').map(i => i.toLowerCase().trim()).filter(i => i !== '');

    const newRecipe = new Recipe({
      title: title.trim(),
      time: time ? time.toString().trim() : '15', // Default 15-minute runtime fallback
      ingredients: formattedIngredients,
      instructions: instructions.trim()
    });

    const savedRecipe = await newRecipe.save();
    console.log("✅ Custom Recipe compiled and written to MongoDB:", savedRecipe);
    res.status(201).json(savedRecipe);

  } catch (err) {
    console.error("❌ CRITICAL DATABASE RECIPE WRITE FAIL:", err);
    res.status(500).json({ message: "Failed to write custom recipe schema into cluster database storage." });
  }
});

// ==========================================
// 3. DELETE: PERMANENTLY DROP RECIPE FROM STORAGE
// ==========================================
router.delete('/delete/:id', async (req, res) => {
  try {
    console.log(`🗑️ Administrative instruction received to remove recipe ID: ${req.params.id}`);
    
    const targetRecipe = await Recipe.findByIdAndDelete(req.params.id);
    
    if (!targetRecipe) {
      return res.status(404).json({ message: "Recipe target could not be found in active collection indices." });
    }
    
    res.json({ message: "Recipe deleted from global pool successfully." });
  } catch (err) {
    console.error("❌ CRITICAL DATABASE RECIPE DELETE FAIL:", err);
    res.status(500).json({ message: "Failed to erase recipe target out of cluster storage." });
  }
});

module.exports = router;