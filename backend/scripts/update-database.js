// 🔄 Database Update Script
// Automatically updates database when models are changed
// Run: node scripts/update-database.js

require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env.local') });
require('dotenv').config();

const mongoose = require('mongoose');
const connectDB = require('../db');

// Import all models to register them
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Category = require('../models/Category');
const Review = require('../models/Review');
const Address = require('../models/Address');
const Coupon = require('../models/Coupon');
const Wishlist = require('../models/Wishlist');

async function updateDatabase() {
  try {
    console.log('🔄 Starting Database Update...');
    console.log('');

    // Connect to database
    await connectDB();
    console.log('✅ Connected to database');
    console.log('');

    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();

    console.log('📊 Current Collections:');
    collections.forEach(col => {
      console.log(`   - ${col.name}`);
    });
    console.log('');

    // Sync indexes for all models
    console.log('🔄 Syncing indexes...');
    
    await User.syncIndexes();
    console.log('   ✅ User indexes synced');
    
    await Product.syncIndexes();
    console.log('   ✅ Product indexes synced');
    
    await Order.syncIndexes();
    console.log('   ✅ Order indexes synced');
    
    await Cart.syncIndexes();
    console.log('   ✅ Cart indexes synced');
    
    await Category.syncIndexes();
    console.log('   ✅ Category indexes synced');
    
    await Review.syncIndexes();
    console.log('   ✅ Review indexes synced');
    
    await Address.syncIndexes();
    console.log('   ✅ Address indexes synced');
    
    await Coupon.syncIndexes();
    console.log('   ✅ Coupon indexes synced');
    
    await Wishlist.syncIndexes();
    console.log('   ✅ Wishlist indexes synced');
    
    console.log('');
    console.log('✅ Database update complete!');
    console.log('');
    console.log('📋 Summary:');
    console.log(`   - Collections: ${collections.length}`);
    console.log('   - All indexes synced');
    console.log('   - Schema changes applied');
    console.log('');

    await mongoose.connection.close();
    process.exit(0);

  } catch (error) {
    console.error('❌ Database update failed:', error.message);
    console.error('');
    console.error('💡 Troubleshooting:');
    console.error('   1. Make sure MongoDB is running');
    console.error('   2. Check MONGODB_URI in .env.local');
    console.error('   3. Verify model files are correct');
    process.exit(1);
  }
}

updateDatabase();

