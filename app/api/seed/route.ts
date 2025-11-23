import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';

const sampleProducts = [
  // Mobile Phones - Amazon Style
  {
    name: 'Samsung Galaxy S24 Ultra 5G (Titanium Black, 12GB RAM, 256GB Storage)',
    description: `Experience the future of smartphones with the Samsung Galaxy S24 Ultra 5G. This flagship device features a revolutionary 200MP camera system that captures stunning photos in any lighting condition. The included S Pen transforms your phone into a creative powerhouse, perfect for note-taking, drawing, and precise navigation.

Key Highlights:
• 200MP Professional Camera: Capture every detail with the world's first 200MP smartphone camera, featuring 100x Space Zoom and Nightography for stunning low-light photos
• S Pen Included: Write, draw, and navigate with precision using the built-in S Pen stylus
• Snapdragon 8 Gen 3: Lightning-fast performance with the most advanced mobile processor
• 6.8" Dynamic AMOLED 2X Display: Immersive viewing experience with 120Hz refresh rate and 2600 nits peak brightness
• 5000mAh Battery: All-day power with 45W Super Fast Charging and Wireless PowerShare
• Titanium Build: Premium titanium construction for durability and elegance
• AI-Powered Features: Galaxy AI enhances your photos, calls, and productivity

Perfect for professionals, content creators, and anyone who demands the best smartphone experience. Includes 1 year manufacturer warranty and 6 months screen replacement guarantee.`,
    price: 124999,
    originalPrice: 134999,
    category: 'Electronics',
    subCategory: 'Mobile Phones',
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800'
    ],
    brand: 'Samsung',
    inStock: true,
    stockQuantity: 45,
    rating: 4.7,
    reviewsCount: 12345,
    features: [
      '200MP Professional Camera with 100x Space Zoom',
      'S Pen Included for Precision Navigation',
      'Snapdragon 8 Gen 3 Processor',
      '6.8" Dynamic AMOLED 2X Display (120Hz)',
      '5000mAh Battery with 45W Fast Charging',
      'Titanium Build - Premium Durability',
      'Galaxy AI - Enhanced Photography & Productivity',
      '5G Ready - Ultra-Fast Connectivity',
      'IP68 Water & Dust Resistance',
      'Wireless PowerShare'
    ],
    specifications: {
      'Display': '6.8 inches, Dynamic AMOLED 2X, 120Hz',
      'Processor': 'Snapdragon 8 Gen 3',
      'RAM': '12GB',
      'Storage': '256GB (Non-expandable)',
      'Rear Camera': '200MP + 50MP + 12MP + 10MP',
      'Front Camera': '12MP',
      'Battery': '5000mAh',
      'Charging': '45W Wired, 15W Wireless',
      'OS': 'Android 14, One UI 6.1',
      'Weight': '233g',
      'Dimensions': '162.3 x 79.0 x 8.6 mm',
      'Water Resistance': 'IP68',
      '5G Support': 'Yes',
      'Warranty': '1 Year Manufacturer Warranty'
    },
    tags: ['mobile', 'samsung', 'smartphone', '5g', 'flagship', 's-pen', '200mp-camera', 'premium'],
  },
  {
    name: 'OnePlus 12R 5G (Iron Gray, 8GB RAM, 128GB Storage)',
    description: `The OnePlus 12R 5G delivers flagship-level performance at an unbeatable price. Powered by the Snapdragon 8 Gen 2 chipset, this device handles everything from intensive gaming to multitasking with ease.

Why Choose OnePlus 12R:
• Snapdragon 8 Gen 2: Flagship processor for smooth performance and efficient power consumption
• 50MP Triple Camera System: Capture stunning photos with Sony IMX890 sensor, 8MP ultra-wide, and 2MP macro lens
• 100W SuperVOOC Charging: Charge from 0 to 100% in just 26 minutes - fastest charging in its segment
• 6.78" 120Hz AMOLED Display: Buttery smooth scrolling and vibrant colors with LTPO 4.0 technology
• OxygenOS 14: Clean, fast, and customizable Android experience
• Premium Build: Glass back with aluminum frame for premium feel
• 5500mAh Battery: All-day battery life that keeps you going

Ideal for gamers, content creators, and power users who want flagship features without breaking the bank. Includes 1 year warranty and 6 months screen protection.`,
    price: 39999,
    originalPrice: 44999,
    category: 'Electronics',
    subCategory: 'Mobile Phones',
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800'
    ],
    brand: 'OnePlus',
    inStock: true,
    stockQuantity: 120,
    rating: 4.6,
    reviewsCount: 8765,
    features: [
      'Snapdragon 8 Gen 2 Processor',
      '50MP Sony IMX890 Main Camera',
      '100W SuperVOOC Fast Charging',
      '6.78" 120Hz LTPO AMOLED Display',
      '5500mAh Long-Lasting Battery',
      'OxygenOS 14 - Clean Android Experience',
      'Premium Glass & Aluminum Build',
      '5G Ready with Dual SIM Support',
      'Stereo Speakers with Dolby Atmos',
      'In-Display Fingerprint Sensor'
    ],
    specifications: {
      'Display': '6.78 inches, AMOLED, 120Hz LTPO',
      'Processor': 'Snapdragon 8 Gen 2',
      'RAM': '8GB LPDDR5X',
      'Storage': '128GB UFS 3.1',
      'Rear Camera': '50MP + 8MP Ultra-wide + 2MP Macro',
      'Front Camera': '16MP',
      'Battery': '5500mAh',
      'Charging': '100W SuperVOOC',
      'OS': 'OxygenOS 14 (Android 14)',
      'Weight': '207g',
      'Dimensions': '163.3 x 75.3 x 8.8 mm',
      '5G Support': 'Yes',
      'Warranty': '1 Year Manufacturer Warranty'
    },
    tags: ['mobile', 'oneplus', 'smartphone', '5g', 'fast-charging', 'gaming', 'flagship'],
  },
  {
    name: 'Xiaomi Redmi Note 13 Pro 5G (Aurora Purple, 8GB RAM, 256GB Storage)',
    description: `The Redmi Note 13 Pro 5G brings flagship camera technology to the mid-range segment. With a groundbreaking 200MP camera, this smartphone captures professional-grade photos that rival devices costing twice as much.

Standout Features:
• 200MP Pro-Grade Camera: Samsung HP3 sensor with OIS captures incredibly detailed photos, even in low light
• MediaTek Dimensity 7200 Ultra: Powerful 4nm chipset optimized for performance and efficiency
• 67W Turbo Charging: Charge your phone to 50% in just 15 minutes
• 6.67" 120Hz AMOLED Display: Crystal-clear visuals with 1800 nits peak brightness and HDR10+ support
• Premium Design: Aurora Purple gradient finish with Corning Gorilla Glass 5 protection
• 5100mAh Battery: Power that lasts all day and beyond
• MIUI 14: Feature-rich interface with regular security updates

Perfect for photography enthusiasts and users who want premium features at an affordable price. Includes 1 year warranty and free screen replacement for first 6 months.`,
    price: 24999,
    originalPrice: 27999,
    category: 'Electronics',
    subCategory: 'Mobile Phones',
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800'
    ],
    brand: 'Xiaomi',
    inStock: true,
    stockQuantity: 200,
    rating: 4.5,
    reviewsCount: 15678,
    features: [
      '200MP Samsung HP3 Camera with OIS',
      'MediaTek Dimensity 7200 Ultra (4nm)',
      '67W Turbo Charging',
      '6.67" 120Hz AMOLED Display',
      '5100mAh Long-Lasting Battery',
      'Premium Aurora Purple Design',
      'Gorilla Glass 5 Protection',
      '5G Dual SIM Support',
      'Stereo Speakers',
      'Side-Mounted Fingerprint Sensor'
    ],
    specifications: {
      'Display': '6.67 inches, AMOLED, 120Hz, 1800 nits',
      'Processor': 'MediaTek Dimensity 7200 Ultra',
      'RAM': '8GB LPDDR5',
      'Storage': '256GB UFS 3.1',
      'Rear Camera': '200MP + 8MP Ultra-wide + 2MP Macro',
      'Front Camera': '16MP',
      'Battery': '5100mAh',
      'Charging': '67W Turbo Charging',
      'OS': 'MIUI 14 (Android 13)',
      'Weight': '199g',
      'Dimensions': '161.1 x 74.9 x 8.0 mm',
      '5G Support': 'Yes',
      'Warranty': '1 Year Manufacturer Warranty'
    },
    tags: ['mobile', 'xiaomi', 'redmi', 'smartphone', 'budget', '200mp-camera', '5g'],
  },
  
  // Laptops - Amazon Style
  {
    name: 'HP Pavilion 15 Laptop (AMD Ryzen 5 5625U, 8GB RAM, 512GB SSD, Windows 11 Home, FHD Display)',
    description: `The HP Pavilion 15 is the perfect companion for students, professionals, and everyday users. Combining powerful AMD Ryzen 5 performance with sleek design, this laptop handles everything from office work to entertainment seamlessly.

Key Benefits:
• AMD Ryzen 5 5625U Processor: 6-core, 12-thread processor delivers smooth multitasking and efficient performance
• 15.6" Full HD IPS Display: Crisp visuals with anti-glare coating for comfortable viewing
• 8GB DDR4 RAM: Smooth performance for multiple applications and browser tabs
• 512GB PCIe NVMe SSD: Lightning-fast boot times and ample storage for your files
• Windows 11 Home Pre-installed: Latest Windows OS with enhanced security and productivity features
• Long Battery Life: Up to 8 hours of battery life for all-day productivity
• Premium Build: Sleek design with aluminum finish and backlit keyboard
• Fast Connectivity: Wi-Fi 6 and Bluetooth 5.0 for seamless wireless connections

Perfect for: Students, Office Work, Content Consumption, Light Gaming, Web Browsing. Includes 1 year HP warranty and 1 year Accidental Damage Protection.`,
    price: 54999,
    originalPrice: 64999,
    category: 'Electronics',
    subCategory: 'Laptops',
    images: [
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800'
    ],
    brand: 'HP',
    inStock: true,
    stockQuantity: 80,
    rating: 4.4,
    reviewsCount: 5432,
    features: [
      'AMD Ryzen 5 5625U (6-core, 12-thread)',
      '8GB DDR4 RAM (Upgradeable to 16GB)',
      '512GB PCIe NVMe M.2 SSD',
      '15.6" FHD IPS Anti-glare Display',
      'Windows 11 Home Pre-installed',
      'Backlit Keyboard',
      'Wi-Fi 6 & Bluetooth 5.0',
      'HD Webcam with Privacy Shutter',
      'Up to 8 Hours Battery Life',
      'Premium Aluminum Build'
    ],
    specifications: {
      'Processor': 'AMD Ryzen 5 5625U (6-core, 12-thread)',
      'RAM': '8GB DDR4-3200MHz (Upgradeable)',
      'Storage': '512GB PCIe NVMe M.2 SSD',
      'Display': '15.6" FHD (1920x1080) IPS Anti-glare',
      'Graphics': 'AMD Radeon Graphics',
      'OS': 'Windows 11 Home',
      'Battery': '3-cell, 41 Wh Li-ion (Up to 8 hours)',
      'Weight': '1.75 kg',
      'Dimensions': '35.8 x 24.2 x 1.79 cm',
      'Ports': '1x USB Type-C, 2x USB Type-A, 1x HDMI, 1x Headphone/Mic',
      'Warranty': '1 Year HP Warranty + 1 Year ADP'
    },
    tags: ['laptop', 'hp', 'pavilion', 'windows', 'ryzen', 'student', 'office'],
  },
  {
    name: 'Lenovo IdeaPad Gaming 3 (AMD Ryzen 5 5600H, 8GB RAM, 512GB SSD, RTX 3050 4GB, Windows 11)',
    description: `Dominate your favorite games with the Lenovo IdeaPad Gaming 3. This powerful gaming laptop combines AMD Ryzen 5 processing power with NVIDIA RTX 3050 graphics for an exceptional gaming experience.

Gaming Performance:
• NVIDIA RTX 3050 4GB GDDR6: Ray-tracing enabled GPU delivers smooth gameplay at 1080p
• AMD Ryzen 5 5600H: 6-core processor optimized for gaming and content creation
• 15.6" FHD 120Hz Display: Buttery smooth gameplay with fast refresh rate
• 8GB DDR4 RAM: Expandable to 32GB for future-proofing
• 512GB NVMe SSD: Fast load times for games and applications
• Legion Coldfront 2.0: Advanced thermal system keeps temperatures low during intense gaming
• Dolby Audio: Immersive sound with dual speakers

Perfect for: Gaming, Streaming, Content Creation, Video Editing, 3D Rendering. Includes 1 year warranty and free Legion gaming software suite.`,
    price: 69999,
    originalPrice: 79999,
    category: 'Electronics',
    subCategory: 'Laptops',
    images: [
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800'
    ],
    brand: 'Lenovo',
    inStock: true,
    stockQuantity: 50,
    rating: 4.6,
    reviewsCount: 3210,
    features: [
      'NVIDIA RTX 3050 4GB GDDR6 Graphics',
      'AMD Ryzen 5 5600H Processor',
      '15.6" FHD 120Hz Display',
      '8GB DDR4 RAM (Upgradeable to 32GB)',
      '512GB NVMe SSD',
      'Legion Coldfront 2.0 Cooling',
      'Dolby Audio Dual Speakers',
      'RGB Backlit Keyboard',
      'Wi-Fi 6 & Bluetooth 5.0',
      'Windows 11 Home Pre-installed'
    ],
    specifications: {
      'Processor': 'AMD Ryzen 5 5600H (6-core, 12-thread)',
      'Graphics': 'NVIDIA GeForce RTX 3050 4GB GDDR6',
      'RAM': '8GB DDR4-3200MHz (Upgradeable to 32GB)',
      'Storage': '512GB NVMe PCIe SSD',
      'Display': '15.6" FHD (1920x1080) IPS 120Hz',
      'OS': 'Windows 11 Home',
      'Battery': '45Wh (Up to 5 hours)',
      'Weight': '2.25 kg',
      'Dimensions': '35.9 x 25.2 x 2.49 cm',
      'Ports': '1x USB-C, 3x USB-A, 1x HDMI 2.1, 1x Ethernet',
      'Warranty': '1 Year Lenovo Warranty'
    },
    tags: ['laptop', 'lenovo', 'gaming', 'rtx', 'gaming-laptop', 'rtx3050'],
  },
  
  // Audio - Amazon Style
  {
    name: 'boAt Airdopes 141 Bluetooth Truly Wireless Earbuds with 42H Playtime, ASAP Charge, ENx Tech, IWP, IPX4 Water Resistance (Active Black)',
    description: `Experience true wireless freedom with the boAt Airdopes 141. These feature-packed earbuds deliver exceptional sound quality, marathon battery life, and crystal-clear calls - all at an unbeatable price.

Why Choose Airdopes 141:
• 42 Hours Total Playtime: Earbuds (10H) + Charging Case (32H) ensures you never run out of music
• ASAP Charge Technology: Get 10 minutes of playtime with just 5 minutes of charging
• ENx Environmental Noise Cancellation: Advanced ENx tech ensures crystal-clear calls even in noisy environments
• Insta Wake Pair (IWP): Seamless auto-connect to your device as soon as you open the case
• IPX4 Sweat & Water Resistant: Perfect for workouts and light rain - never worry about sweat damage
• 13mm Drivers: Powerful bass and crisp treble for an immersive audio experience
• Touch Controls: Easy-to-use touch controls for music, calls, and voice assistant
• Low Latency Mode: Perfect for gaming and video watching with minimal audio delay
• Ergonomic Design: Comfortable fit for extended listening sessions

Perfect for: Daily Commute, Workouts, Gaming, Office Calls, Music Lovers. Includes 1 year warranty and 6 months replacement guarantee.`,
    price: 1299,
    originalPrice: 1999,
    category: 'Electronics',
    subCategory: 'Audio',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800'
    ],
    brand: 'boAt',
    inStock: true,
    stockQuantity: 500,
    rating: 4.3,
    reviewsCount: 45678,
    features: [
      '42 Hours Total Battery Life',
      'ASAP Charge - 5 min = 10 min playtime',
      'ENx Environmental Noise Cancellation',
      'Insta Wake Pair (IWP) Technology',
      'IPX4 Sweat & Water Resistant',
      '13mm Dynamic Drivers',
      'Touch Controls',
      'Low Latency Mode for Gaming',
      'Ergonomic Design',
      'Bluetooth 5.3 Connectivity'
    ],
    specifications: {
      'Battery Life': '10H (Earbuds) + 32H (Case) = 42H Total',
      'Charging Time': '2 Hours (Case), 1 Hour (Earbuds)',
      'Driver Size': '13mm Dynamic Drivers',
      'Bluetooth Version': '5.3',
      'Range': '10 meters',
      'Water Resistance': 'IPX4',
      'Weight': '4.9g per earbud',
      'Frequency Response': '20Hz - 20kHz',
      'Charging Port': 'USB Type-C',
      'Warranty': '1 Year Manufacturer Warranty'
    },
    tags: ['earbuds', 'boat', 'bluetooth', 'wireless', 'audio', 'budget', 'gaming'],
  },
  {
    name: 'Sony WH-CH720N Active Noise Cancelling Wireless Headphones with 35H Battery Life, Quick Charge, Hi-Res Audio, Multipoint Connection (Black)',
    description: `Immerse yourself in pure sound with the Sony WH-CH720N. These premium wireless headphones feature industry-leading Active Noise Cancellation (ANC) technology that blocks out the world, letting you focus on your music.

Premium Features:
• Industry-Leading ANC: Advanced noise cancellation technology blocks out ambient noise for immersive listening
• 35-Hour Battery Life: Enjoy all-day listening with quick charge - 3 minutes gives you 1 hour of playback
• Hi-Res Audio Support: Experience studio-quality sound with LDAC codec support
• Multipoint Connection: Connect to two devices simultaneously - switch between phone and laptop seamlessly
• 30mm Drivers: Powerful drivers deliver deep bass and crystal-clear highs
• Comfortable Design: Lightweight build (192g) with soft earpads for extended wear
• Quick Attention Mode: Cover the right earcup to instantly lower volume and hear your surroundings
• Voice Assistant Support: Hands-free control with Google Assistant and Amazon Alexa

Perfect for: Travel, Commuting, Office Work, Music Production, Audiophiles. Includes 1 year Sony warranty and free Sony Headphones Connect app.`,
    price: 8990,
    originalPrice: 12990,
    category: 'Electronics',
    subCategory: 'Audio',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800'
    ],
    brand: 'Sony',
    inStock: true,
    stockQuantity: 150,
    rating: 4.7,
    reviewsCount: 12345,
    features: [
      'Active Noise Cancellation (ANC)',
      '35-Hour Battery Life',
      'Quick Charge - 3 min = 1 hour',
      'Hi-Res Audio (LDAC) Support',
      'Multipoint Connection',
      '30mm Dynamic Drivers',
      'Quick Attention Mode',
      'Voice Assistant Support',
      'Lightweight Design (192g)',
      'Sony Headphones Connect App'
    ],
    specifications: {
      'Battery Life': '35 Hours (ANC ON), 50 Hours (ANC OFF)',
      'Charging Time': '3 Hours (Full Charge)',
      'Quick Charge': '3 minutes = 1 hour playback',
      'Driver Size': '30mm Dynamic Drivers',
      'Bluetooth Version': '5.2',
      'Codec Support': 'SBC, AAC, LDAC',
      'Weight': '192g',
      'Frequency Response': '7Hz - 20kHz',
      'Charging Port': 'USB Type-C',
      'Warranty': '1 Year Sony Warranty'
    },
    tags: ['headphones', 'sony', 'noise-cancelling', 'wireless', 'premium', 'anc'],
  },
  
  // TVs - Amazon Style
  {
    name: 'Samsung 55" Crystal 4K Ultra HD Smart LED TV (UA55CUE70AKLXL, 2024 Model)',
    description: `Transform your living room into a cinematic experience with the Samsung Crystal 4K UHD Smart TV. This 55-inch masterpiece delivers stunning picture quality with HDR10+ support, making every scene come alive with vibrant colors and incredible detail.

Premium Features:
• 4K Ultra HD Resolution: Four times the resolution of Full HD for crystal-clear picture quality
• HDR10+ Support: Enhanced contrast and colors for a more realistic viewing experience
• Tizen OS: Access to thousands of apps including Netflix, Prime Video, Disney+ Hotstar, and more
• Voice Control: Control your TV with Bixby, Alexa, or Google Assistant
• Crystal Processor 4K: Optimizes content to 4K quality for sharper images
• Game Mode: Low input lag for smooth gaming experience
• Multiple Connectivity Options: 3 HDMI ports, 2 USB ports, Wi-Fi, Bluetooth
• Sleek Design: Bezel-less design blends seamlessly into any room

Perfect for: Movie Watching, Gaming, Streaming, Sports, Family Entertainment. Includes 1 year Samsung warranty and free installation support.`,
    price: 54990,
    originalPrice: 69990,
    category: 'Electronics',
    subCategory: 'TVs',
    images: [
      'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800',
      'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800',
      'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800'
    ],
    brand: 'Samsung',
    inStock: true,
    stockQuantity: 60,
    rating: 4.5,
    reviewsCount: 8765,
    features: [
      '55" 4K Ultra HD Display',
      'HDR10+ Support',
      'Tizen Smart TV OS',
      'Voice Control (Bixby/Alexa/Google)',
      'Crystal Processor 4K',
      'Game Mode',
      '3x HDMI, 2x USB Ports',
      'Wi-Fi & Bluetooth',
      'Bezel-less Design',
      '20W Dolby Audio'
    ],
    specifications: {
      'Screen Size': '55 inches',
      'Resolution': '3840 x 2160 (4K UHD)',
      'Display Type': 'LED',
      'HDR Support': 'HDR10+',
      'Smart TV OS': 'Tizen OS',
      'Processor': 'Crystal Processor 4K',
      'Audio': '20W Dolby Audio',
      'HDMI Ports': '3',
      'USB Ports': '2',
      'Connectivity': 'Wi-Fi, Bluetooth, Ethernet',
      'Warranty': '1 Year Samsung Warranty'
    },
    tags: ['tv', 'samsung', '4k', 'smart-tv', '55-inch', 'hdr'],
  },
  {
    name: 'OnePlus 43" Y Series 4K Smart Android TV (43Y1S Pro, 2024 Model)',
    description: `Experience premium entertainment with the OnePlus Y Series 4K Smart Android TV. Combining stunning visuals, powerful performance, and seamless Android TV experience, this TV delivers exceptional value.

Why Choose OnePlus TV:
• 4K Ultra HD Display: Immersive viewing with 3840x2160 resolution and 93% DCI-P3 color gamut
• Android TV 11: Access to Google Play Store with thousands of apps and games
• Dolby Audio: Rich, immersive sound with Dolby Audio and DTS Virtual:X
• OxygenPlay: OnePlus's content discovery platform with curated content
• Google Assistant Built-in: Control your TV and smart home devices with your voice
• MEMC Technology: Motion smoothing for clearer fast-action scenes
• Gamma Engine: Enhanced picture quality with advanced image processing
• Premium Build: Metal bezel-less design with premium finish

Perfect for: Streaming, Gaming, Smart Home Integration, Family Entertainment. Includes 1 year warranty and free wall mount bracket.`,
    price: 29999,
    originalPrice: 34999,
    category: 'Electronics',
    subCategory: 'TVs',
    images: [
      'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800',
      'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800',
      'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800'
    ],
    brand: 'OnePlus',
    inStock: true,
    stockQuantity: 100,
    rating: 4.4,
    reviewsCount: 5432,
    features: [
      '43" 4K Ultra HD Display',
      'Android TV 11',
      'Dolby Audio & DTS Virtual:X',
      'OxygenPlay Content Platform',
      'Google Assistant Built-in',
      'MEMC Motion Smoothing',
      'Gamma Engine',
      'Metal Bezel-less Design',
      '3x HDMI, 2x USB Ports',
      'Wi-Fi & Bluetooth'
    ],
    specifications: {
      'Screen Size': '43 inches',
      'Resolution': '3840 x 2160 (4K UHD)',
      'Display Type': 'LED',
      'Color Gamut': '93% DCI-P3',
      'Smart TV OS': 'Android TV 11',
      'Audio': '24W Dolby Audio',
      'HDMI Ports': '3',
      'USB Ports': '2',
      'Connectivity': 'Wi-Fi 5, Bluetooth 5.0',
      'Warranty': '1 Year OnePlus Warranty'
    },
    tags: ['tv', 'oneplus', 'android-tv', '4k', '43-inch', 'smart-tv'],
  },
  
  // Home & Kitchen - Amazon Style
  {
    name: 'Prestige Nakshatra Plus 3 Litre Pressure Cooker (Aluminium, Silver)',
    description: `Cook faster, healthier meals with the Prestige Nakshatra Plus Pressure Cooker. This 3-litre capacity cooker features a revolutionary 3-layer base that ensures even heat distribution, cooking your food 40% faster while preserving nutrients.

Key Benefits:
• 3-Layer Base Technology: Aluminum base with steel core ensures even heat distribution and prevents burning
• Safety Features: Pressure regulator, gasket release system, and safety valve for worry-free cooking
• 40% Faster Cooking: Saves time and energy while preserving vitamins and minerals
• Durable Construction: High-grade aluminum body with premium finish
• Perfect Size: 3-litre capacity ideal for families of 3-4 members
• Easy to Clean: Non-stick inner coating makes cleaning effortless
• Versatile Cooking: Perfect for rice, dal, vegetables, meat, and traditional Indian dishes
• Prestige Quality: Trusted brand with 70+ years of experience

Perfect for: Daily Cooking, Rice & Dal, Vegetables, Meat, Traditional Indian Cuisine. Includes 1 year warranty and free recipe book.`,
    price: 1299,
    originalPrice: 1899,
    category: 'Home & Kitchen',
    subCategory: 'Cookware',
    images: [
      'https://images.unsplash.com/photo-1585515320310-25983362e08f?w=800',
      'https://images.unsplash.com/photo-1585515320310-25983362e08f?w=800',
      'https://images.unsplash.com/photo-1585515320310-25983362e08f?w=800'
    ],
    brand: 'Prestige',
    inStock: true,
    stockQuantity: 300,
    rating: 4.6,
    reviewsCount: 23456,
    features: [
      '3-Layer Base Technology',
      'Safety Pressure Regulator',
      '40% Faster Cooking',
      '3-Litre Capacity',
      'Non-Stick Inner Coating',
      'Durable Aluminum Construction',
      'Gasket Release System',
      'Safety Valve',
      'Easy to Clean',
      'Prestige Quality Assurance'
    ],
    specifications: {
      'Capacity': '3 Litres',
      'Material': 'Aluminum',
      'Base Type': '3-Layer Base',
      'Weight': '1.2 kg',
      'Dimensions': '24 x 24 x 15 cm',
      'Safety Features': 'Pressure Regulator, Safety Valve, Gasket Release',
      'Warranty': '1 Year Prestige Warranty',
      'Ideal For': 'Family of 3-4 members',
      'Cooking Time': '40% faster than regular cooking',
      'Country of Origin': 'India'
    },
    tags: ['pressure-cooker', 'prestige', 'kitchen', 'cooking', 'indian', 'aluminum'],
  },
  {
    name: 'Bajaj Majesty MX 11 1200W Mixer Grinder with 3 Jars (Stainless Steel Jars, White)',
    description: `Power through your kitchen tasks with the Bajaj Majesty MX 11 Mixer Grinder. This powerful 1200W appliance features 3 stainless steel jars and advanced overload protection, making it perfect for grinding, blending, and mixing.

Powerful Performance:
• 1200W Powerful Motor: Handles tough grinding tasks with ease - from spices to nuts
• 3 Stainless Steel Jars: Large jar (1.5L), Medium jar (1L), Small jar (0.4L) for versatile use
• Overload Protection: Built-in protection prevents motor damage during heavy use
• Stainless Steel Blades: Sharp, rust-resistant blades for efficient grinding
• Compact Design: Space-saving design fits easily in any kitchen
• Easy to Clean: Removable jars and blades make cleaning simple
• Safety Lock System: Prevents accidental operation
• Long-Lasting: Durable construction ensures years of reliable service

Perfect for: Grinding Spices, Making Chutneys, Blending Smoothies, Mixing Batters, Grinding Nuts. Includes 2 years warranty and free service kit.`,
    price: 3499,
    originalPrice: 4499,
    category: 'Home & Kitchen',
    subCategory: 'Appliances',
    images: [
      'https://images.unsplash.com/photo-1585515320310-25983362e08f?w=800',
      'https://images.unsplash.com/photo-1585515320310-25983362e08f?w=800',
      'https://images.unsplash.com/photo-1585515320310-25983362e08f?w=800'
    ],
    brand: 'Bajaj',
    inStock: true,
    stockQuantity: 200,
    rating: 4.5,
    reviewsCount: 18765,
    features: [
      '1200W Powerful Motor',
      '3 Stainless Steel Jars (1.5L + 1L + 0.4L)',
      'Overload Protection',
      'Stainless Steel Blades',
      'Safety Lock System',
      'Compact Design',
      'Easy to Clean',
      'Rust-Resistant',
      'Long-Lasting',
      'Bajaj Quality'
    ],
    specifications: {
      'Motor Power': '1200W',
      'Jars': '3 Stainless Steel Jars',
      'Jar Capacity': '1.5L (Large), 1L (Medium), 0.4L (Small)',
      'Blades': 'Stainless Steel',
      'Weight': '4.5 kg',
      'Voltage': '230V AC',
      'Warranty': '2 Years Bajaj Warranty',
      'Color': 'White',
      'Safety Features': 'Overload Protection, Safety Lock',
      'Country of Origin': 'India'
    },
    tags: ['mixer-grinder', 'bajaj', 'kitchen-appliance', 'grinding', 'indian', '1200w'],
  },
  
  // Fashion - Amazon Style
  {
    name: 'Allen Solly Men\'s Regular Fit Casual Shirt (Pack of 2, Cotton Blend)',
    description: `Elevate your wardrobe with Allen Solly's premium casual shirts. This pack of 2 features wrinkle-free cotton blend fabric that stays fresh all day, perfect for both office and casual occasions.

Premium Quality:
• 60% Cotton, 40% Polyester Blend: Perfect balance of comfort and durability
• Wrinkle-Free Technology: Stay crisp and professional throughout the day
• Regular Fit: Comfortable fit that flatters all body types
• Contemporary Styling: Modern design with button-down collar and chest pocket
• Easy Care: Machine washable, no ironing required
• Pack of 2: Great value - get 2 shirts for the price of one
• Premium Brand: Trusted Allen Solly quality since 1993
• Versatile Colors: Perfect for office, parties, and casual outings

Perfect for: Office Wear, Casual Outings, Parties, Daily Wear. Available in multiple color combinations. Includes 1 year quality guarantee.`,
    price: 1999,
    originalPrice: 2999,
    category: 'Clothing',
    subCategory: 'Shirts',
    images: [
      'https://images.unsplash.com/photo-1594938291221-94f18c0e4b83?w=800',
      'https://images.unsplash.com/photo-1594938291221-94f18c0e4b83?w=800',
      'https://images.unsplash.com/photo-1594938291221-94f18c0e4b83?w=800'
    ],
    brand: 'Allen Solly',
    inStock: true,
    stockQuantity: 150,
    rating: 4.4,
    reviewsCount: 8765,
    features: [
      '60% Cotton, 40% Polyester Blend',
      'Wrinkle-Free Technology',
      'Regular Fit',
      'Pack of 2 Shirts',
      'Button-Down Collar',
      'Chest Pocket',
      'Machine Washable',
      'No Ironing Required',
      'Premium Brand Quality',
      'Contemporary Styling'
    ],
    specifications: {
      'Fabric': '60% Cotton, 40% Polyester',
      'Fit': 'Regular Fit',
      'Care Instructions': 'Machine Wash',
      'Pack Contents': '2 Shirts',
      'Collar Type': 'Button-Down',
      'Sleeve Type': 'Full Sleeve',
      'Country of Origin': 'India',
      'Brand': 'Allen Solly',
      'Warranty': '1 Year Quality Guarantee',
      'Ideal For': 'Office & Casual Wear'
    },
    tags: ['shirt', 'allen-solly', 'mens-wear', 'casual', 'formal', 'pack-of-2'],
  },
  {
    name: 'Manyavar Men\'s Embroidered Kurta Set with Churidar (Festive Collection, Premium Fabric)',
    description: `Make a statement at festivals and weddings with Manyavar's exquisite embroidered kurta set. This premium ensemble features intricate handwork, luxurious fabric, and traditional elegance that sets you apart.

Festive Elegance:
• Premium Fabric: High-quality fabric blend ensures comfort and durability
• Intricate Embroidery: Handcrafted embroidery adds traditional charm
• Complete Set: Includes kurta and matching churidar
• Festive Collection: Perfect for Diwali, weddings, and special occasions
• Comfortable Fit: Tailored for comfort without compromising on style
• Easy Maintenance: Easy to care for, maintains its elegance
• Premium Brand: Manyavar - India's leading ethnic wear brand
• Traditional Design: Classic patterns with modern touches

Perfect for: Festivals, Weddings, Religious Ceremonies, Special Occasions. Includes 1 year quality guarantee and free alteration support.`,
    price: 3499,
    originalPrice: 4999,
    category: 'Clothing',
    subCategory: 'Ethnic Wear',
    images: [
      'https://images.unsplash.com/photo-1594938291221-94f18c0e4b83?w=800',
      'https://images.unsplash.com/photo-1594938291221-94f18c0e4b83?w=800',
      'https://images.unsplash.com/photo-1594938291221-94f18c0e4b83?w=800'
    ],
    brand: 'Manyavar',
    inStock: true,
    stockQuantity: 100,
    rating: 4.6,
    reviewsCount: 5432,
    features: [
      'Premium Quality Fabric',
      'Intricate Hand Embroidery',
      'Complete Set (Kurta + Churidar)',
      'Festive Collection',
      'Traditional Design',
      'Comfortable Fit',
      'Easy Maintenance',
      'Premium Brand',
      'Elegant Styling',
      'Perfect for Special Occasions'
    ],
    specifications: {
      'Set Contents': 'Kurta + Churidar',
      'Fabric': 'Premium Blend',
      'Embroidery': 'Handcrafted',
      'Care Instructions': 'Dry Clean Recommended',
      'Occasion': 'Festive & Wedding',
      'Brand': 'Manyavar',
      'Country of Origin': 'India',
      'Warranty': '1 Year Quality Guarantee',
      'Fit': 'Regular Fit',
      'Collection': 'Festive Collection'
    },
    tags: ['kurta', 'manyavar', 'ethnic-wear', 'festive', 'traditional', 'wedding'],
  },
  
  // Books - Amazon Style
  {
    name: 'The Immortals of Meluha by Amish Tripathi (Shiva Trilogy Book 1, Paperback)',
    description: `Discover the epic tale that reimagines Lord Shiva as a mortal man in this bestselling mythological fiction novel. The first book in the acclaimed Shiva Trilogy by Amish Tripathi.

About the Book:
• Bestselling Novel: Over 2.5 million copies sold worldwide
• Mythological Fiction: A fresh take on Indian mythology
• Shiva Trilogy: First book in the trilogy that started a revolution
• Indian Author: Written by acclaimed Indian author Amish Tripathi
• Engaging Narrative: Fast-paced storytelling that keeps you hooked
• Cultural Richness: Deep dive into Indian culture and mythology
• Paperback Edition: Easy to carry and read
• Perfect Gift: Ideal for mythology lovers and fiction readers

Perfect for: Mythology Enthusiasts, Fiction Lovers, Young Adults, Book Collectors. Includes free bookmark and author's note.`,
    price: 299,
    originalPrice: 399,
    category: 'Books',
    subCategory: 'Fiction',
    images: [
      'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800',
      'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800'
    ],
    brand: 'Westland',
    inStock: true,
    stockQuantity: 500,
    rating: 4.7,
    reviewsCount: 23456,
    features: [
      'Bestselling Novel (2.5M+ copies)',
      'Mythological Fiction',
      'Shiva Trilogy Book 1',
      'Indian Author - Amish Tripathi',
      'Engaging Narrative',
      'Cultural Richness',
      'Paperback Edition',
      'Perfect Gift',
      'Fast-Paced Storytelling',
      'Acclaimed Series'
    ],
    specifications: {
      'Author': 'Amish Tripathi',
      'Publisher': 'Westland',
      'Language': 'English',
      'Format': 'Paperback',
      'Pages': '390 pages',
      'ISBN': '9789380658742',
      'Genre': 'Mythological Fiction',
      'Series': 'Shiva Trilogy (Book 1)',
      'Publication Date': '2010',
      'Country of Origin': 'India'
    },
    tags: ['books', 'fiction', 'amish-tripathi', 'mythology', 'indian-author', 'bestseller'],
  },
  {
    name: 'Atomic Habits by James Clear (Hindi Edition, Paperback) - An Easy & Proven Way to Build Good Habits',
    description: `Transform your life with the #1 New York Times bestseller now available in Hindi. Learn the proven framework for building good habits and breaking bad ones, one small step at a time.

Why Read This Book:
• #1 Bestseller: Over 10 million copies sold worldwide
• Proven Framework: Science-backed methods for habit formation
• Hindi Edition: Now available in Hindi for wider reach
• Practical Guide: Actionable strategies you can implement immediately
• Self-Help Classic: Essential reading for personal development
• Easy to Understand: Clear explanations with real-world examples
• Life-Changing: Transform your habits, transform your life
• Perfect Gift: Ideal for anyone looking to improve themselves

Perfect for: Self-Improvement Enthusiasts, Students, Professionals, Anyone Seeking Change. Includes free habit tracker template.`,
    price: 399,
    originalPrice: 499,
    category: 'Books',
    subCategory: 'Self-Help',
    images: [
      'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800',
      'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800'
    ],
    brand: 'Penguin',
    inStock: true,
    stockQuantity: 300,
    rating: 4.8,
    reviewsCount: 18765,
    features: [
      '#1 New York Times Bestseller',
      '10M+ Copies Sold Worldwide',
      'Proven Framework',
      'Hindi Edition',
      'Practical Strategies',
      'Science-Backed Methods',
      'Easy to Understand',
      'Life-Changing Content',
      'Actionable Advice',
      'Perfect Gift'
    ],
    specifications: {
      'Author': 'James Clear',
      'Publisher': 'Penguin',
      'Language': 'Hindi',
      'Format': 'Paperback',
      'Pages': '320 pages',
      'ISBN': '9780143459008',
      'Genre': 'Self-Help',
      'Publication Date': '2018',
      'Original Language': 'English',
      'Country of Origin': 'India'
    },
    tags: ['books', 'self-help', 'james-clear', 'habits', 'motivation', 'bestseller', 'hindi'],
  },
  
  // Sports - Amazon Style
  {
    name: 'Nike Men\'s Revolution 6 Running Shoes (Black/White, Lightweight, Cushioned)',
    description: `Hit the ground running with Nike Revolution 6. These lightweight running shoes feature breathable mesh upper and cushioned midsole for comfortable runs, whether you're training or racing.

Running Performance:
• Lightweight Design: Reduced weight for faster, more efficient runs
• Breathable Mesh Upper: Keeps your feet cool and comfortable
• Cushioned Midsole: Soft foam provides impact absorption
• Durable Rubber Outsole: Long-lasting traction on various surfaces
• Comfortable Fit: Secure fit that moves with your foot
• Versatile Use: Perfect for running, walking, and gym workouts
• Nike Quality: Trusted brand for athletic footwear
• Classic Design: Timeless black and white colorway

Perfect for: Running, Jogging, Walking, Gym Workouts, Daily Wear. Includes 1 year warranty against manufacturing defects.`,
    price: 3999,
    originalPrice: 5499,
    category: 'Sports',
    subCategory: 'Footwear',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'
    ],
    brand: 'Nike',
    inStock: true,
    stockQuantity: 200,
    rating: 4.5,
    reviewsCount: 12345,
    features: [
      'Lightweight Design',
      'Breathable Mesh Upper',
      'Cushioned Midsole',
      'Durable Rubber Outsole',
      'Comfortable Fit',
      'Versatile Use',
      'Nike Quality',
      'Classic Black/White Design',
      'Impact Absorption',
      'Secure Fit'
    ],
    specifications: {
      'Brand': 'Nike',
      'Model': 'Revolution 6',
      'Type': 'Running Shoes',
      'Upper Material': 'Mesh',
      'Sole Material': 'Rubber',
      'Closure': 'Lace-Up',
      'Weight': 'Lightweight',
      'Color': 'Black/White',
      'Warranty': '1 Year Manufacturing Warranty',
      'Ideal For': 'Running, Walking, Gym'
    },
    tags: ['shoes', 'nike', 'running', 'sports', 'footwear', 'lightweight'],
  },
  
  // Electronics - Smartwatch - Amazon Style
  {
    name: 'Fire-Boltt Phoenix Smart Watch with Bluetooth Calling, 1.3" Display, 100+ Sports Modes, 7 Days Battery (Black)',
    description: `Stay connected and track your fitness with the Fire-Boltt Phoenix Smart Watch. This feature-packed smartwatch offers Bluetooth calling, 100+ sports modes, and week-long battery life - all at an unbeatable price.

Smart Features:
• Bluetooth Calling: Make and receive calls directly from your watch
• 1.3" HD Display: Large, vibrant display for easy viewing
• 100+ Sports Modes: Track various activities from running to swimming
• Heart Rate Monitor: 24/7 heart rate tracking for health insights
• 7 Days Battery Life: Week-long battery means less charging
• Sleep Tracking: Monitor your sleep patterns for better rest
• IP67 Water Resistant: Safe for workouts and light rain
• Smart Notifications: Get calls, messages, and app alerts on your wrist
• Health Monitoring: Track steps, calories, distance, and more

Perfect for: Fitness Enthusiasts, Daily Wear, Health Monitoring, Active Lifestyle. Includes 1 year warranty and free fitness app access.`,
    price: 1999,
    originalPrice: 2999,
    category: 'Electronics',
    subCategory: 'Wearables',
    images: [
      'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800',
      'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800',
      'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800'
    ],
    brand: 'Fire-Boltt',
    inStock: true,
    stockQuantity: 400,
    rating: 4.3,
    reviewsCount: 34567,
    features: [
      'Bluetooth Calling',
      '1.3" HD Display',
      '100+ Sports Modes',
      '24/7 Heart Rate Monitor',
      '7 Days Battery Life',
      'Sleep Tracking',
      'IP67 Water Resistant',
      'Smart Notifications',
      'Health Monitoring',
      'Free Fitness App'
    ],
    specifications: {
      'Display': '1.3" HD Color Display',
      'Battery Life': '7 Days',
      'Sports Modes': '100+',
      'Water Resistance': 'IP67',
      'Bluetooth': '5.0',
      'Compatibility': 'Android & iOS',
      'Sensors': 'Heart Rate, Accelerometer, Gyroscope',
      'Weight': '45g',
      'Warranty': '1 Year Fire-Boltt Warranty',
      'Charging Time': '2 Hours'
    },
    tags: ['smartwatch', 'fire-boltt', 'fitness', 'bluetooth-calling', 'wearable', 'health'],
  },
  
  // Gaming - Amazon Style
  {
    name: 'Sony PlayStation 5 Console (CFI-1208A01R) with DualSense Wireless Controller - Next-Gen Gaming',
    description: `Experience the future of gaming with the Sony PlayStation 5. This next-generation console delivers lightning-fast loading, stunning 4K graphics, and immersive gameplay experiences that redefine what's possible.

Next-Gen Features:
• Ultra-High Speed SSD: Load games in seconds, not minutes
• 4K Gaming: Stunning visuals at up to 4K resolution with ray tracing
• DualSense Controller: Haptic feedback and adaptive triggers for immersive gameplay
• Ray Tracing: Realistic lighting and reflections for cinematic visuals
• 3D Audio: Immersive sound that puts you in the game
• Backward Compatible: Play thousands of PS4 games
• Exclusive Games: Access to PlayStation exclusives
• Fast Performance: Smooth 60fps gameplay, up to 120fps support

Perfect for: Gaming Enthusiasts, Content Creators, Entertainment, Next-Gen Experience. Includes 1 year Sony warranty and 3 months PlayStation Plus membership.`,
    price: 54990,
    originalPrice: 59990,
    category: 'Electronics',
    subCategory: 'Gaming',
    images: [
      'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800',
      'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800',
      'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800'
    ],
    brand: 'Sony',
    inStock: true,
    stockQuantity: 25,
    rating: 4.9,
    reviewsCount: 8765,
    features: [
      'Ultra-High Speed SSD',
      '4K Gaming with Ray Tracing',
      'DualSense Wireless Controller',
      '3D Audio Technology',
      'Backward Compatible with PS4',
      'Exclusive PlayStation Games',
      'Smooth 60fps (Up to 120fps)',
      'Fast Loading Times',
      'Immersive Haptic Feedback',
      'Next-Gen Gaming Experience'
    ],
    specifications: {
      'CPU': 'AMD Zen 2 (8-core, 3.5GHz)',
      'GPU': 'AMD RDNA 2 (10.28 TFLOPS)',
      'Memory': '16GB GDDR6',
      'Storage': '825GB Custom SSD',
      'Resolution': 'Up to 4K UHD',
      'Frame Rate': 'Up to 120fps',
      'Ray Tracing': 'Yes',
      'Backward Compatibility': 'PS4 Games',
      'Warranty': '1 Year Sony Warranty',
      'Included': 'DualSense Controller, HDMI Cable, Power Cable'
    },
    tags: ['gaming', 'playstation', 'ps5', 'console', 'sony', 'next-gen', '4k'],
  },
];

export async function POST() {
  try {
    await connectDB();

    // Clear existing products
    const deleted = await Product.deleteMany({});
    console.log(`Deleted ${deleted.deletedCount} existing products`);

    // Transform products to match schema (add categoryName for compatibility)
    const productsToInsert = sampleProducts.map(p => ({
      ...p,
      categoryName: p.category, // Add categoryName for compatibility
    }));

    // Insert sample products
    const inserted = await Product.insertMany(productsToInsert);

    return NextResponse.json({ 
      message: 'Database seeded successfully', 
      count: inserted.length,
      deleted: deleted.deletedCount,
      inserted: inserted.length,
      products: inserted.map(p => ({ id: p._id, name: p.name }))
    });
  } catch (error) {
    console.error('Error seeding database:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    
    // Provide helpful error message for MongoDB connection issues
    if (errorMessage.includes('ECONNREFUSED') || errorMessage.includes('connect')) {
      return NextResponse.json({ 
        error: 'MongoDB connection failed',
        details: errorMessage,
        help: 'Please ensure MongoDB is running. Options: 1) Install MongoDB locally, 2) Use MongoDB Atlas (cloud) and set MONGODB_URI in .env.local',
        mongodbUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce'
      }, { status: 500 });
    }
    
    return NextResponse.json({ 
      error: 'Failed to seed database',
      details: errorMessage
    }, { status: 500 });
  }
}




