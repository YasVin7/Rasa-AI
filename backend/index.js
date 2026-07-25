const dns = require('node:dns');
dns.setDefaultResultOrder('ipv4first');
dns.setServers(['8.8.8.8', '1.1.1.1']); 

const express = require('express');
const cors = require('cors');
const connectDB = require('./Config/db'); 
require('dotenv').config();

const recipeRoutes = require('./routes/recipeRoutes'); 
const pantryRoutes = require('./routes/pantryRoutes');
const recipeSubmissionRoutes = require('./routes/recipeSubmissionRoutes');

const app = express();

// 1. Connect to Database
connectDB(); 

// 2. Middleware
app.use(cors());
app.use(express.json()); 


// 3. Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/recipes', recipeRoutes);
app.use('/api/pantry', pantryRoutes);
app.use('/api/submissions', recipeSubmissionRoutes);


app.get('/', (req, res) => {
    res.send("Rasa-AI Backend is Live!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});