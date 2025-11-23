// 🚀 Backend Configuration - Reads from .env
// Centralized config for backend

require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env.local') });

const config = {
  // Database
  db: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce',
    name: process.env.DATABASE_NAME || 'ecommerce',
  },

  // Server
  server: {
    port: parseInt(process.env.PORT || process.env.BACKEND_PORT || '5000', 10),
    host: process.env.HOST || 'localhost',
    url: process.env.BACKEND_URL || `http://localhost:${process.env.PORT || process.env.BACKEND_PORT || '5000'}`,
  },

  // CORS
  cors: {
    origin: process.env.CORS_ORIGIN || process.env.CORS_ORIGINS?.split(',') || ['http://localhost:3000'],
    credentials: true,
  },

  // Authentication
  auth: {
    jwtSecret: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  },

  // Environment
  env: {
    nodeEnv: process.env.NODE_ENV || 'development',
    isDevelopment: process.env.NODE_ENV === 'development',
    isProduction: process.env.NODE_ENV === 'production',
    enableLogging: process.env.ENABLE_LOGGING !== 'false',
    logLevel: process.env.LOG_LEVEL || 'info',
  },
};

module.exports = config;

