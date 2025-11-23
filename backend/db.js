const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce';
    
    if (!mongoURI) {
      throw new Error('MongoDB URI is not defined. Please set MONGODB_URI in .env file');
    }

    // Removed deprecated options (useNewUrlParser, useUnifiedTopology)
    // These are automatically enabled in mongoose v8+
    const conn = await mongoose.connect(mongoURI);

    console.log(`✅ MongoDB Connected Successfully!`);
    console.log(`   Host: ${conn.connection.host}`);
    console.log(`   Database: ${conn.connection.name}`);
    
    // Connection event handlers
    mongoose.connection.on('error', (err) => {
      console.error(`❌ MongoDB connection error: ${err.message}`);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('⚠️  MongoDB disconnected');
    });

    mongoose.connection.on('reconnected', () => {
      console.log('✅ MongoDB reconnected');
    });

    // Graceful shutdown
    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      console.log('✅ MongoDB connection closed gracefully');
      process.exit(0);
    });

  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.error('💡 Make sure MongoDB is running:');
    console.error('   macOS: brew services start mongodb-community');
    console.error('   Linux: sudo systemctl start mongod');
    console.error('   Windows: net start MongoDB');
    process.exit(1);
  }
};

module.exports = connectDB;




