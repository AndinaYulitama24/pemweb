const express = require('express');
const cors = require('cors');

const eventRoutes = require('./routes/events');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/events', eventRoutes);

// Default route
app.get('/', (req, res) => {
    res.json({ 
        success: true,
        message: '🎉 Event Kampus API Berhasil Berjalan!', 
        version: '1.0.0',
        endpoints: {
            getAllEvents: 'GET /api/events',
            getEventById: 'GET /api/events/:id',
            createEvent: 'POST /api/events',
            updateEvent: 'PUT /api/events/:id',
            deleteEvent: 'DELETE /api/events/:id',
            registerEvent: 'POST /api/events/:id/register'
        }
    });
});

// Health check route
app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// 404 handler - VERSI AMAN
app.use((req, res) => {
    res.status(404).json({ 
        success: false, 
        message: '❌ Endpoint tidak ditemukan',
        path: req.originalUrl,
        suggestion: 'Cek dokumentasi di GET /'
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('🔥 Error:', err.stack);
    res.status(500).json({ 
        success: false, 
        message: '💥 Terjadi kesalahan internal server' 
    });
});

module.exports = app;