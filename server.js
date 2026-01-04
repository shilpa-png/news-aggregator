const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// MongoDB Connection with setup wizard
const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/news-aggregator';
    
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    
    console.log('✅ MongoDB connected successfully');
    console.log(`📊 Database: news-aggregator`);
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    console.log('\n📝 Setup Instructions:');
    console.log('1. Create a .env file in the project root');
    console.log('2. Add your MongoDB URI: MONGODB_URI=your_connection_string');
    console.log('3. Example: MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/news-aggregator');
    console.log('\n💡 Get MongoDB connection string:');
    console.log('   - MongoDB Atlas: https://www.mongodb.com/cloud/atlas');
    console.log('   - Local MongoDB: mongodb://localhost:27017/news-aggregator');
    process.exit(1);
  }
};

connectDB();

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/preferences', require('./routes/preferences'));
app.use('/api/articles', require('./routes/articles'));
app.use('/api/feed', require('./routes/feed'));
app.use('/api/engagement', require('./routes/engagement'));
app.use('/api/topics', require('./routes/topics'));
app.use('/api/feedback', require('./routes/feedback'));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date(),
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message,
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 News Aggregator Server running on port ${PORT}`);
  console.log(`📡 API Base URL: http://localhost:${PORT}/api`);
  console.log(`🏥 Health Check: http://localhost:${PORT}/api/health`);
  console.log('\n✨ Server is ready to accept requests!\n');
});

module.exports = app;
