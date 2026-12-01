// server.js
// Main entry point for Smart Curriculum Activity & Attendance App
// Syllabus Units: Unit I (Node core modules), Unit II (Express.js HTTP server), Unit III (Middleware), Unit IV (MongoDB/Mongoose)

const express = require('express');
const path = require('path');
require('dotenv').config();

// Local Database Configuration Module (Unit I & Unit IV)
const connectDB = require('./config/db');

// Import Routes (Unit II: express.Router)
const studentRoutes = require('./routes/studentRoutes');
const attendanceRoutes = require('./routes/attendanceRoutes');
const activityRoutes = require('./routes/activityRoutes');
const reportRoutes = require('./routes/reportRoutes');

// Express App Initialization (Unit II)
const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// ---------------- MIDDLEWARE SETUP (Unit III) ---------------- //
// 1. JSON Body Parser: Parses incoming requests with JSON payloads (req.body)
app.use(express.json());

// 2. URL-encoded Parser: Parses standard form submissions
app.use(express.urlencoded({ extended: false }));

// 3. Static Files Middleware: Serves HTML, CSS, client-side JS from 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// ---------------- API ROUTES (Unit II) ---------------- //
app.use('/api/students', studentRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/activities', activityRoutes);
app.use('/api/reports', reportRoutes);

// ---------------- HEALTH CHECK ROUTE ---------------- //
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Smart Curriculum Activity & Attendance API is active and running!',
        timestamp: new Date().toISOString()
    });
});

// ---------------- GLOBAL ERROR HANDLER (Unit II) ---------------- //
app.use((err, req, res, next) => {
    console.error('Server Error:', err.stack);
    res.status(500).json({
        success: false,
        message: 'Internal Server Error',
        error: err.message
    });
});

// ---------------- START HTTP SERVER (Unit II) ---------------- //
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
