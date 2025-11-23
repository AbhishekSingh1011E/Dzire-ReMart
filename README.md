# Dzire ReMart - Modern E-Commerce Application

A fully-functional, Amazon-like e-commerce web application built with Next.js 14, TypeScript, and Tailwind CSS. Features a beautiful UI inspired by modern e-commerce platforms with complete shopping cart functionality.

![Dzire ReMart E-Commerce](https://images.unsplash.com/photo-1557821552-17105176677c?w=1200)

## 🚀 Quick Navigation

**🆕 New to this project?** → [START_HERE.md](START_HERE.md)

**📍 Need to find code?** → [CODE_LOCATION_GUIDE.md](CODE_LOCATION_GUIDE.md)

**🎯 Frontend vs Backend?** → [FRONTEND_BACKEND_GUIDE.md](FRONTEND_BACKEND_GUIDE.md)

---

## ✨ Features

### 🛍️ Shopping Experience
- **Product Catalog** - Browse products with beautiful card layouts
- **Product Details** - Detailed product pages with image gallery, ratings, and features
- **Shopping Cart** - Add/remove products, update quantities with persistent state
- **Wishlist** - Save favorite items for later (coming soon)
- **Search & Filter** - Find products easily with search and category filters

### 🎨 Modern UI/UX
- **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- **Hero Banner** - Eye-catching promotional banners with animations
- **Product Carousel** - Smooth scrolling product displays
- **Featured Categories** - Easy navigation through product categories
- **Blog Section** - Content marketing integration

### 💳 Checkout & Payment
- **Secure Checkout** - Complete checkout flow with form validation
- **Order Summary** - Real-time order total calculation
- **Multiple Payment Options** - Support for various payment methods
- **Address Management** - Save and manage shipping addresses

### 👤 User Features
- **User Account** - Personal account dashboard
- **Order History** - Track past orders
- **Profile Management** - Update personal information
- **Saved Addresses** - Manage delivery locations

## 🚀 Tech Stack

### 🎨 Frontend (Client-Side)
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** Zustand
- **Icons:** Lucide React
- **Deployment:** Vercel-ready

### 🖥️ Backend (Server-Side)
- **Framework:** Express.js
- **Database:** MongoDB
- **ORM:** Mongoose
- **Authentication:** JWT
- **Password Hashing:** bcryptjs

---

## 🎯 Frontend vs Backend - Quick Guide

### **🎨 FRONTEND (Client-Side)**
**Location:** Root directory (`app/`, `components/`, `store/`)

- **What it is:** User Interface - What users see
- **Run:** `npm run dev` (from root)
- **Port:** 3000
- **Files:** Pages, Components, State, Types

**📖 See:** [FRONTEND_README.md](FRONTEND_README.md) for details

### **🖥️ BACKEND (Server-Side)**
**Location:** `backend/` directory

- **What it is:** API Server & Database
- **Run:** `cd backend && npm run dev`
- **Port:** 5000
- **Files:** Server, Database, Models

**📖 See:** [backend/README.md](backend/README.md) for details

**📖 Complete Guide:** [FRONTEND_BACKEND_GUIDE.md](FRONTEND_BACKEND_GUIDE.md)

## 📦 Installation

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Setup Instructions

1. **Clone or navigate to the project directory:**
```bash
cd ecom
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run the development server:**
```bash
npm run dev
```

4. **Open your browser:**
```
http://localhost:3000
```

## 📁 Project Structure

```
ecom/
├── app/                    # Next.js App Router pages
│   ├── account/           # User account page
│   ├── cart/              # Shopping cart page
│   ├── checkout/          # Checkout page
│   ├── product/[id]/      # Dynamic product detail pages
│   ├── wishlist/          # Wishlist page
│   ├── layout.tsx         # Root layout with header/footer
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # Reusable React components
│   ├── Header.tsx         # Site header with navigation
│   ├── Footer.tsx         # Site footer
│   ├── HeroBanner.tsx     # Hero section with promotions
│   ├── FeatureIcons.tsx   # Feature highlights
│   ├── ProductCard.tsx    # Product card component
│   ├── PopularProducts.tsx # Popular products section
│   ├── PromotionalBanners.tsx # Promo banner cards
│   ├── FeaturedCategories.tsx # Category grid
│   ├── BlogSection.tsx    # Blog posts display
│   └── FAQ.tsx            # FAQ accordion
├── store/                 # State management
│   └── cartStore.ts       # Shopping cart store (Zustand)
├── types/                 # TypeScript type definitions
│   └── index.ts           # Shared types
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── tailwind.config.ts     # Tailwind CSS configuration
└── next.config.js         # Next.js configuration
```

### 📚 Documentation Files

- 📖 [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) - Complete file structure guide
- 🧭 [QUICK_NAVIGATION.md](QUICK_NAVIGATION.md) - Quick file finder guide
- ✨ [FEATURES.md](FEATURES.md) - Complete features list
- 🚀 [SETUP.md](SETUP.md) - Setup instructions
- 🗄️ [BACKEND_SETUP.md](BACKEND_SETUP.md) - Backend setup guide
- 🧩 [COMPONENT_GUIDE.md](COMPONENT_GUIDE.md) - Component usage guide

## 🎯 Key Components

### Header Component
- Logo and branding
- Search bar with category filter
- Shopping cart with live total
- Navigation menu
- User account access

### Product Card
- Product image with hover effects
- Price display with original price strikethrough
- Star ratings
- Quantity controls
- Add to cart functionality
- Stock status indicator

### Shopping Cart Store (Zustand)
- Add/remove items
- Update quantities
- Persistent storage (localStorage)
- Total price calculation
- Item count tracking

### Checkout Flow
1. Shopping Cart Review
2. Shipping Information Form
3. Payment Details Form
4. Order Summary
5. Order Confirmation

## 🎨 Customization

### Colors
Edit `tailwind.config.ts` to customize the color scheme:
```typescript
colors: {
  primary: {
    DEFAULT: '#7E53D4',  // Purple
    light: '#9B7FDB',
    dark: '#6441A5',
  },
  yellow: {
    brand: '#FED501',     // Brand yellow
  },
}
```

### Adding Products
Edit `components/PopularProducts.tsx` to add more products:
```typescript
const sampleProducts: Product[] = [
  {
    id: '1',
    name: 'Product Name',
    price: 99.99,
    image: 'image-url',
    rating: 5,
    inStock: true,
    category: 'Category',
  },
  // Add more products...
];
```

## 🔧 Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 🌟 Features Breakdown

### Home Page
- Hero banner with season sale promotion
- Feature icons (delivery, insurance, credit, rewards)
- Popular products carousel
- Promotional product banners
- Featured categories grid
- Blog posts section
- FAQ accordion

### Product Detail Page
- Image gallery with thumbnails
- Product information and description
- Price and discount display
- Stock availability
- Quantity selector
- Add to cart button
- Product features list
- Reviews section (ready for integration)

### Shopping Cart
- List of cart items with images
- Quantity adjustment controls
- Remove item functionality
- Order summary with subtotal, tax, shipping
- Continue shopping or proceed to checkout

### Checkout
- Shipping information form
- Payment details form
- Order summary sidebar
- Form validation
- Responsive layout

## 📱 Responsive Design

The application is fully responsive and optimized for:
- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large Desktop (1280px+)

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Deploy with default settings

### Deploy to Netlify

1. Build the project: `npm run build`
2. Deploy the `.next` folder

## 🔐 Environment Variables

Create a `.env.local` file for environment-specific variables:

```env
NEXT_PUBLIC_API_URL=your_api_url
NEXT_PUBLIC_STRIPE_KEY=your_stripe_key
```

## 🛣️ Roadmap

- [ ] User authentication (login/signup)
- [ ] Backend API integration
- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Product reviews and ratings
- [ ] Advanced search with filters
- [ ] Product recommendations
- [ ] Email notifications
- [ ] Order tracking
- [ ] Admin dashboard
- [ ] Multi-language support

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Developer

Built with ❤️ using Next.js and modern web technologies.

## 🙏 Acknowledgments

- Design inspired by modern e-commerce platforms
- Icons by Lucide React
- Images from Unsplash

---

**Happy Shopping! 🛒**

For questions or support, please open an issue on GitHub.
# Dzire-ReMart
