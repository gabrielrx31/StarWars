const express = require('express');
const path = require('path');
const characterRoutes = require('./routes/characterRoute');
const loggingMiddleware = require('./middlewares/loggingMiddleware');

const app = express();

//Add logging middleware
app.use(loggingMiddleware);

//Serve static files from views directory
app.use(express.static(path.join(__dirname, '../src/views')));
//Middleware to parse JSON bodies
app.use(express.json());

//Character routes : all routes starting with /characters
app.use('/characters', characterRoutes);


//Middleware for 404 errors
app.use((req, res, next) => {
    res.status(404).json({ 
        error: 'Route not found',
        message: `Cannot ${req.method} ${req.url}`,
        availableEndpoints: [
            'GET /characters',
            'POST /characters'
        ]
    });
});

module.exports = app;