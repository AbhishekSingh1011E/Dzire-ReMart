// Script to create a demo user for testing
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce';

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  image: { type: String, default: '' },
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String,
  },
}, { timestamps: true });

const User = mongoose.models.User || mongoose.model('User', UserSchema);

async function createDemoUser() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    console.log('📍 URI:', MONGODB_URI.replace(/\/\/.*@/, '//***:***@'));
    
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const demoEmail = 'demo@example.com';
    const demoPassword = 'demo123';

    // Check if user exists
    const existingUser = await User.findOne({ email: demoEmail });
    if (existingUser) {
      console.log('ℹ️  Demo user already exists');
      console.log('   Email:', demoEmail);
      console.log('   Password:', demoPassword);
      await mongoose.disconnect();
      return;
    }

    // Create demo user
    const hashedPassword = await bcrypt.hash(demoPassword, 12);
    const user = await User.create({
      name: 'Demo User',
      email: demoEmail,
      password: hashedPassword,
    });

    console.log('✅ Demo user created successfully!');
    console.log('   Email:', demoEmail);
    console.log('   Password:', demoPassword);
    console.log('   User ID:', user._id);

    await mongoose.disconnect();
    console.log('✅ Disconnected from MongoDB');
  } catch (error) {
    console.error('❌ Error:', error.message);
    
    if (error.message.includes('ECONNREFUSED')) {
      console.log('\n💡 Solution:');
      console.log('1. Make sure MongoDB is running');
      console.log('2. Check your MONGODB_URI in .env.local');
      console.log('3. For MongoDB Atlas, check network access settings');
    }
    
    process.exit(1);
  }
}

createDemoUser();

