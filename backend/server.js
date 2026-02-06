const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const { testConnection } = require('./config/db');

// Import routes
const donorRoutes = require('./routes/donors');
const bloodRequestRoutes = require('./routes/bloodRequests');
const emergencyServiceRoutes = require('./routes/emergencyServices');
const ngoEventRoutes = require('./routes/ngoEvents');
const adminRoutes = require('./routes/admin');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// API Routes
app.use('/api/donors', donorRoutes);
app.use('/api/blood-requests', bloodRequestRoutes);
app.use('/api/emergency-services', emergencyServiceRoutes);
app.use('/api/ngo-events', ngoEventRoutes);
app.use('/api/admin', adminRoutes);

// Health check route
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'Server is running',
        timestamp: new Date().toISOString()
    });
});

// Root route
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'All-in-One Emergency & Community Support System API',
        version: '1.0.0',
        endpoints: {
            donors: '/api/donors',
            bloodRequests: '/api/blood-requests',
            emergencyServices: '/api/emergency-services',
            ngoEvents: '/api/ngo-events',
            admin: '/api/admin'
        }
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: err.message
    });
});

// Start server
const startServer = async () => {
    try {
        // Test database connection
        const dbConnected = await testConnection();

        if (!dbConnected) {
            console.error('⚠️  Warning: Database connection failed. Please check your configuration.');
            console.log('Server will start, but database operations will fail.');
        }

        app.listen(PORT, () => {
            console.log('='.repeat(50));
            console.log('🚀 All-in-One Emergency & Community Support System');
            console.log('='.repeat(50));
            console.log(`✅ Server running on port ${PORT}`);
            console.log(`📡 API URL: http://localhost:${PORT}`);
            console.log(`🏥 Health Check: http://localhost:${PORT}/api/health`);
            console.log('='.repeat(50));
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();

module.exports = app;
