const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    username: { 
        type: String, 
        required: true, 
        unique: true,
        trim: true 
    },
    password: { 
        type: String, 
        required: true 
    },
    role: { 
        type: String, 
        enum: ['user', 'admin'], 
        default: 'user' 
    },
    // OOP Feature: Encapsulating custom pantry items directly within the user model instance
    pantryInventory: { 
        type: [String], 
        default: [] 
    },
    createdAt: { 
        type: Date, 
        default: Date.now 
    }
});

/**
 * Summary: Mongoose Model instantiation for User objects.
 * Encapsulates standard entity properties satisfying schema validation requirements.
 */
module.exports = mongoose.model('User', UserSchema);