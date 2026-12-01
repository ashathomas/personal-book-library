require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');

const app = express();

// Middleware
app.use(cors({
    origin: process.env.CLIENT_URL || 'https://personal-book-libraryfrontend.vercel.app'
}));

app.use(express.json());

// Connect database
connectDB();

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/books', require('./routes/bookRoutes'));

// Home route
app.get('/', (req, res) => {
    res.send('Personal Book Library API is running');
});

// Not found
app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});

// Server
const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
// });
module.exports = app;