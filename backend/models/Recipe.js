const mongoose = require('mongoose');

const RecipeSchema = new mongoose.Schema({
  title:        { type: String, required: true },
  ingredients:  [{ type: String, required: true }],
  instructions: { type: String, required: true },
  status:       { type: String, enum: ['approved', 'pending', 'rejected'], default: 'pending' },
  submittedBy:  { type: String, default: 'Community User' },
  createdAt:    { type: Date, default: Date.now }
});

module.exports = mongoose.model('Recipe', RecipeSchema);