// Load environment variables (tries .env.local first, then .env)
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env.local') });
require('dotenv').config(); // Fallback to backend/.env if exists

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const connectDB = require('./db');
const config = require('./config');

// Import models
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');
const Cart = require('./models/Cart');

const app = express();
const PORT = config.server.port;
const SECRET_KEY = config.auth.jwtSecret;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors({
  origin: config.cors.origin,
  credentials: config.cors.credentials,
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Routes

// Get all products
app.get('/api/products', async (req, res) => {
  try {
    const { category, search, minPrice, maxPrice, sort } = req.query;
    let query = {};

    // Filter by category
    if (category && category !== 'All') {
      query.category = category;
    }

    // Search
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    // Price range
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }

    // Build sort options
    let sortOptions = {};
    if (sort === 'price-asc') {
      sortOptions.price = 1;
    } else if (sort === 'price-desc') {
      sortOptions.price = -1;
    } else if (sort === 'rating') {
      sortOptions.rating = -1;
    } else {
      sortOptions.createdAt = -1; // Default sort by newest
    }

    const products = await Product.find(query).sort(sortOptions);
    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single product
app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get categories
app.get('/api/categories', async (req, res) => {
  try {
    const categories = await Product.distinct('category');
    res.json(['All', ...categories]);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// User registration
app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      email,
      password: hashedPassword,
      name,
    });

    // Generate token
    const token = jwt.sign({ id: user._id, email: user.email }, SECRET_KEY, { expiresIn: '24h' });

    res.status(201).json({
      token,
      user: { id: user._id, email: user.email, name: user.name }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// User login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Generate token
    const token = jwt.sign({ id: user._id, email: user.email }, SECRET_KEY, { expiresIn: '24h' });

    res.json({
      token,
      user: { id: user._id, email: user.email, name: user.name }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get cart
app.get('/api/cart', authenticateToken, async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id }).populate('items.productId');
    if (!cart) {
      return res.json([]);
    }

    // Format cart items
    const formattedItems = cart.items.map(item => ({
      id: item._id,
      productId: item.productId._id,
      quantity: item.quantity,
      product: item.productId
    }));

    res.json(formattedItems);
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add to cart
app.post('/api/cart', authenticateToken, async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    let cart = await Cart.findOne({ userId: req.user.id });

    if (!cart) {
      // Create new cart
      cart = await Cart.create({
        userId: req.user.id,
        items: [{ productId, quantity }]
      });
    } else {
      // Check if product already in cart
      const existingItemIndex = cart.items.findIndex(
        item => item.productId.toString() === productId
      );

      if (existingItemIndex > -1) {
        // Update quantity
        cart.items[existingItemIndex].quantity += quantity;
      } else {
        // Add new item
        cart.items.push({ productId, quantity });
      }

      await cart.save();
    }

    // Populate and return cart
    await cart.populate('items.productId');
    const formattedItems = cart.items.map(item => ({
      id: item._id,
      productId: item.productId._id,
      quantity: item.quantity,
      product: item.productId
    }));

    res.json(formattedItems);
  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update cart item
app.put('/api/cart/:itemId', authenticateToken, async (req, res) => {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;

    const cart = await Cart.findOne({ userId: req.user.id });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    if (quantity <= 0) {
      // Remove item
      cart.items = cart.items.filter(item => item._id.toString() !== itemId);
    } else {
      // Update quantity
      const item = cart.items.find(item => item._id.toString() === itemId);
      if (!item) {
        return res.status(404).json({ message: 'Cart item not found' });
      }
      item.quantity = quantity;
    }

    await cart.save();
    await cart.populate('items.productId');

    const formattedItems = cart.items.map(item => ({
      id: item._id,
      productId: item.productId._id,
      quantity: item.quantity,
      product: item.productId
    }));

    res.json(formattedItems);
  } catch (error) {
    console.error('Error updating cart:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Remove from cart
app.delete('/api/cart/:itemId', authenticateToken, async (req, res) => {
  try {
    const { itemId } = req.params;

    const cart = await Cart.findOne({ userId: req.user.id });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.items = cart.items.filter(item => item._id.toString() !== itemId);
    await cart.save();
    await cart.populate('items.productId');

    const formattedItems = cart.items.map(item => ({
      id: item._id,
      productId: item.productId._id,
      quantity: item.quantity,
      product: item.productId
    }));

    res.json(formattedItems);
  } catch (error) {
    console.error('Error removing from cart:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create order
app.post('/api/orders', authenticateToken, async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;

    // Calculate total
    let total = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(404).json({ message: `Product ${item.productId} not found` });
      }

      total += product.price * item.quantity;
      orderItems.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
        image: product.image || product.images[0] || ''
      });
    }

    const order = await Order.create({
      userId: req.user.id,
      items: orderItems,
      total,
      shippingAddress,
      paymentMethod,
      status: 'pending'
    });

    // Clear cart
    await Cart.findOneAndUpdate(
      { userId: req.user.id },
      { items: [] }
    );

    res.status(201).json(order);
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user orders
app.get('/api/orders', authenticateToken, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single order
app.get('/api/orders/:id', authenticateToken, async (req, res) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, userId: req.user.id });
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Seed database with initial products (optional - for testing)
app.post('/api/seed', async (req, res) => {
  try {
    // Clear existing products
    await Product.deleteMany({});

    const sampleProducts = [
      {
        name: 'Wireless Bluetooth Headphones',
        category: 'Electronics',
        price: 79.99,
        rating: 4.5,
        reviews: 1234,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
        images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'],
        description: 'High-quality wireless headphones with noise cancellation, 30-hour battery life, and premium sound quality.',
        inStock: true,
        stockQuantity: 50,
        brand: 'TechSound',
        features: ['Noise Cancellation', '30-hour battery', 'Premium sound'],
        tags: ['audio', 'wireless', 'headphones']
      },
      {
        name: 'Smart Watch Series 7',
        category: 'Electronics',
        price: 399.99,
        rating: 4.8,
        reviews: 2341,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
        images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'],
        description: 'Advanced smartwatch with health tracking, GPS, and stunning AMOLED display.',
        inStock: true,
        stockQuantity: 30,
        brand: 'SmartTech',
        features: ['Health Tracking', 'GPS', 'AMOLED Display'],
        tags: ['smartwatch', 'wearable', 'fitness']
      },
      {
        name: 'Ultra HD 4K Camera',
        category: 'Electronics',
        price: 899.99,
        rating: 4.7,
        reviews: 856,
        image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500',
        images: ['https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500'],
        description: 'Professional 4K camera with 20MP sensor, image stabilization, and WiFi connectivity.',
        inStock: true,
        stockQuantity: 15,
        brand: 'PhotoPro',
        features: ['4K Video', '20MP Sensor', 'Image Stabilization'],
        tags: ['camera', 'photography', '4k']
      },
      {
        name: 'Leather Laptop Bag',
        category: 'Accessories',
        price: 59.99,
        rating: 4.3,
        reviews: 432,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
        images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500'],
        description: 'Premium leather laptop bag with multiple compartments, fits up to 15.6" laptops.',
        inStock: true,
        stockQuantity: 75,
        brand: 'LuxeBags',
        features: ['Premium Leather', 'Multiple Compartments', 'Fits 15.6"'],
        tags: ['bag', 'laptop', 'accessories']
      },
      {
        name: 'Gaming Mechanical Keyboard',
        category: 'Electronics',
        price: 129.99,
        rating: 4.6,
        reviews: 1876,
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
        images: ['https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500'],
        description: 'RGB mechanical keyboard with blue switches, programmable keys, and aluminum frame.',
        inStock: true,
        stockQuantity: 40,
        brand: 'GameGear',
        features: ['RGB Lighting', 'Mechanical Switches', 'Programmable Keys'],
        tags: ['keyboard', 'gaming', 'mechanical']
      },
      {
        name: 'Running Shoes Pro',
        category: 'Sports',
        price: 119.99,
        rating: 4.4,
        reviews: 923,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
        images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500'],
        description: 'Lightweight running shoes with advanced cushioning and breathable mesh upper.',
        inStock: true,
        stockQuantity: 60,
        brand: 'SportMax',
        features: ['Lightweight', 'Advanced Cushioning', 'Breathable'],
        tags: ['shoes', 'running', 'sports']
      },
      {
        name: 'Wireless Mouse',
        category: 'Electronics',
        price: 29.99,
        rating: 4.2,
        reviews: 654,
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500',
        images: ['https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500'],
        description: 'Ergonomic wireless mouse with precision tracking and long battery life.',
        inStock: true,
        stockQuantity: 100,
        brand: 'TechMouse',
        features: ['Ergonomic Design', 'Precision Tracking', 'Long Battery Life'],
        tags: ['mouse', 'wireless', 'accessories']
      },
      {
        name: 'Portable Bluetooth Speaker',
        category: 'Electronics',
        price: 49.99,
        rating: 4.5,
        reviews: 1543,
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
        images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500'],
        description: 'Waterproof portable speaker with 360° sound, 12-hour battery, and deep bass.',
        inStock: true,
        stockQuantity: 45,
        brand: 'SoundWave',
        features: ['Waterproof', '360° Sound', '12-hour Battery'],
        tags: ['speaker', 'bluetooth', 'portable']
      },
      {
        name: 'Fitness Tracker Band',
        category: 'Electronics',
        price: 39.99,
        rating: 4.1,
        reviews: 789,
        image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500',
        images: ['https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500'],
        description: 'Track your steps, heart rate, and sleep patterns with this sleek fitness band.',
        inStock: true,
        stockQuantity: 80,
        brand: 'FitLife',
        features: ['Step Tracking', 'Heart Rate Monitor', 'Sleep Tracking'],
        tags: ['fitness', 'tracker', 'wearable']
      },
      {
        name: 'Backpack Travel 40L',
        category: 'Accessories',
        price: 79.99,
        rating: 4.6,
        reviews: 567,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
        images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500'],
        description: 'Durable travel backpack with laptop compartment, USB charging port, and rain cover.',
        inStock: true,
        stockQuantity: 35,
        brand: 'TravelPro',
        features: ['Laptop Compartment', 'USB Charging Port', 'Rain Cover'],
        tags: ['backpack', 'travel', 'accessories']
      },
      {
        name: 'USB-C Hub 7-in-1',
        category: 'Electronics',
        price: 44.99,
        rating: 4.4,
        reviews: 1234,
        image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500',
        images: ['https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500'],
        description: '7-in-1 USB-C hub with HDMI, USB 3.0, SD card reader, and USB-C power delivery.',
        inStock: true,
        stockQuantity: 90,
        brand: 'ConnectHub',
        features: ['HDMI Port', 'USB 3.0', 'SD Card Reader', 'Power Delivery'],
        tags: ['hub', 'usb-c', 'accessories']
      },
      {
        name: 'Yoga Mat Premium',
        category: 'Sports',
        price: 34.99,
        rating: 4.7,
        reviews: 892,
        image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
        images: ['https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500'],
        description: 'Non-slip yoga mat with extra cushioning, eco-friendly material, and carrying strap.',
        inStock: true,
        stockQuantity: 55,
        brand: 'YogaFlex',
        features: ['Non-slip', 'Extra Cushioning', 'Eco-friendly'],
        tags: ['yoga', 'fitness', 'mat']
      }
    ];

    await Product.insertMany(sampleProducts);

    res.json({ message: 'Database seeded successfully', count: sampleProducts.length });
  } catch (error) {
    console.error('Error seeding database:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
