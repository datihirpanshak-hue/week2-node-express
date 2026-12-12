
require('dotenv').config();

const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// GET route
app.get('/', (req, res) => {
    res.send('My Week 2 API!');
});

// POST route
app.post('/user', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: 'Name and email are required'
        });
    }

    res.status(201).json({
        message: `Hello, ${name}!`,
        email: email
    });
});

// GET user by ID
app.get('/user/:id', (req, res) => {
    const userId = req.params.id;

    res.json({
        message: `User profile ID: ${userId}`
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
