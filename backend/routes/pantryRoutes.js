const express = require('express');
const router = express.Router();
const Pantry = require('../models/Pantry');

// 1. READ ALL RECORDS FOR A SPECIFIC USER ID
router.get('/:userId', async (req, res) => {
  try {
    const items = await Pantry.find({ userId: req.params.userId });
    res.json(items);
  } catch (err) {
    console.error("❌ CRITICAL DATABASE READ ERROR:", err);
    res.status(500).json({ message: err.message });
  }
});

// 2. CREATE AND SAVE AN INGREDIENT DOCUMENT TO MONGO
router.post('/add', async (req, res) => {
  try {
    const { userId, name, quantity } = req.body;
    
    // Explicit server validation tracking
    console.log("📥 Incoming Payload Received:", req.body);
    
    if (!userId || !name || !quantity) {
      console.log("⚠️ Validation Rejected: Missing fields!");
      return res.status(400).json({ message: "Missing tracking configurations" });
    }

    const newItem = new Pantry({
      userId: userId,
      name: name,
      quantity: quantity
    });

    const savedItem = await newItem.save();
    console.log("✅ Successfully written to MongoDB:", savedItem);
    res.status(201).json(savedItem);

  } catch (err) {
    console.error("❌ CRITICAL DATABASE WRITE FAIL:", err);
    res.status(500).json({ message: err.message });
  }
});

// 3. UPDATE AN INVENTORY DOCUMENT QUANTITY STAPLE
router.put('/update/:id', async (req, res) => {
  try {
    const updatedItem = await Pantry.findByIdAndUpdate(
      req.params.id,
      { quantity: req.body.quantity },
      { new: true }
    );
    res.json(updatedItem);
  } catch (err) {
    console.error("❌ CRITICAL DATABASE UPDATE FAIL:", err);
    res.status(500).json({ message: err.message });
  }
});

// 4. DELETE AN INVENTORY DOCUMENT OUT OF THE CLUSTER
router.delete('/delete/:id', async (req, res) => {
  try {
    await Pantry.findByIdAndDelete(req.params.id);
    res.json({ message: "Dropped record entry" });
  } catch (err) {
    console.error("❌ CRITICAL DATABASE DELETE FAIL:", err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;