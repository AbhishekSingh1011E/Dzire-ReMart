// 🚀 Centralized Configuration - Reads from .env.local
// This file optimizes all environment variable access

// Database Configuration
export const dbConfig = {
  uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce',
  name: process.env.DATABASE_NAME || 'ecommerce',
};

// Backend Configuration
export const backendConfig = {
  port: parseInt(process.env.BACKEND_PORT || process.env.PORT || '5000', 10),
  url: process.env.BACKEND_URL || `http://localhost:${process.env.BACKEND_PORT || process.env.PORT || '5000'}`,
  apiPrefix: process.env.BACKEND_API_PREFIX || '/api',
  corsOrigin: process.env.CORS_ORIGIN || process.env.CORS_ORIGINS?.split(',') || ['http://localhost:3000'],
};

// Frontend Configuration
export const frontendConfig = {
  port: parseInt(process.env.NEXT_PUBLIC_PORT || '3000', 10),
  url: process.env.NEXT_PUBLIC_URL || `http://localhost:${process.env.NEXT_PUBLIC_PORT || '3000'}`,
  apiUrl: process.env.NEXT_PUBLIC_API_URL || `${backendConfig.url}${backendConfig.apiPrefix}`,
};

// Authentication Configuration
export const authConfig = {
  jwtSecret: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  passwordResetExpires: parseInt(process.env.PASSWORD_RESET_EXPIRES || '1', 10),
  emailVerificationExpires: parseInt(process.env.EMAIL_VERIFICATION_EXPIRES || '24', 10),
};

// Environment
export const envConfig = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isDevelopment: process.env.NODE_ENV === 'development',
  isProduction: process.env.NODE_ENV === 'production',
  debug: process.env.DEBUG === 'true',
  enableApiLogging: process.env.ENABLE_API_LOGGING !== 'false',
};

// Export all configs
export const config = {
  db: dbConfig,
  backend: backendConfig,
  frontend: frontendConfig,
  auth: authConfig,
  env: envConfig,
};

// Helper function to get API URL
export const getApiUrl = (endpoint: string = '') => {
  const baseUrl = frontendConfig.apiUrl;
  return endpoint ? `${baseUrl}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}` : baseUrl;
};

// Default export
export default config;

