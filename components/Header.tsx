'use client';

import { ShoppingCart, Heart, User, ChevronDown, Menu, Search, LogOut, LogIn } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';
import { useState, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { formatIndianPrice } from '@/lib/utils';

const categories = [
  {
    name: 'Electronics',
    icon: '📱',
    slug: 'Electronics',
    subcategories: ['Smartphones', 'Laptops', 'Tablets', 'Headphones', 'Cameras', 'Smart Watches', 'Gaming Consoles', 'Accessories'],
    featured: true,
    banner: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=200&fit=crop',
    deal: 'Up to 40% off',
    topBrands: ['Apple', 'Samsung', 'OnePlus', 'Xiaomi'],
    badge: 'HOT DEALS',
    badgeColor: 'bg-red-500',
  },
  {
    name: 'Fashion',
    icon: '👕',
    slug: 'Fashion',
    subcategories: ["Men's Wear", "Women's Wear", 'Kids Fashion', 'Accessories', 'Footwear', 'Watches', 'Jewelry', 'Bags'],
    featured: true,
    banner: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=200&fit=crop',
    deal: 'New Season Sale',
    topBrands: ['Nike', 'Adidas', 'Puma', 'Levi\'s'],
    badge: 'TRENDING',
    badgeColor: 'bg-pink-500',
  },
  {
    name: 'Home & Garden',
    icon: '🏠',
    slug: 'Home',
    subcategories: ['Furniture', 'Kitchen', 'Decor', 'Garden Tools', 'Bedding', 'Lighting', 'Storage', 'Bath'],
    featured: true,
    banner: 'https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=400&h=200&fit=crop',
    deal: 'Home Makeover Deals',
    topBrands: ['IKEA', 'Godrej', 'Urban Ladder', 'Pepperfry'],
    badge: 'BEST VALUE',
    badgeColor: 'bg-green-500',
  },
  {
    name: 'Sports & Fitness',
    icon: '⚽',
    slug: 'Sports',
    subcategories: ['Gym Equipment', 'Sportswear', 'Outdoor Gear', 'Yoga', 'Cycling', 'Swimming', 'Cricket', 'Football'],
    featured: false,
    banner: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=200&fit=crop',
    deal: 'Fitness Goals Sale',
    topBrands: ['Decathlon', 'Nike', 'Adidas', 'Reebok'],
    badge: 'NEW',
    badgeColor: 'bg-blue-500',
  },
  {
    name: 'Beauty & Health',
    icon: '💄',
    slug: 'Beauty',
    subcategories: ['Skincare', 'Makeup', 'Haircare', 'Fragrances', 'Wellness', 'Bath & Body', 'Tools', 'Men\'s Grooming'],
    featured: false,
    banner: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=200&fit=crop',
    deal: 'Beauty Essentials',
    topBrands: ['Lakme', 'Maybelline', 'L\'Oreal', 'Dove'],
    badge: 'TOP RATED',
    badgeColor: 'bg-purple-500',
  },
  {
    name: 'Books & Media',
    icon: '📚',
    slug: 'Books',
    subcategories: ['Fiction', 'Non-Fiction', 'Educational', 'Comics', 'Magazines', 'Audiobooks', 'E-Books', 'Stationery'],
    featured: false,
    banner: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=400&h=200&fit=crop',
    deal: 'Reading Month Special',
    topBrands: ['Penguin', 'Harper Collins', 'Scholastic', 'Oxford'],
    badge: 'BESTSELLERS',
    badgeColor: 'bg-amber-500',
  },
  {
    name: 'Toys & Games',
    icon: '🧸',
    slug: 'Toys',
    subcategories: ['Action Figures', 'Board Games', 'Puzzles', 'Educational Toys', 'Outdoor Toys', 'LEGO', 'Dolls', 'RC Toys'],
    featured: false,
    banner: 'https://images.unsplash.com/photo-1560582861-45078880e48e?w=400&h=200&fit=crop',
    deal: 'Kids Joy Sale',
    topBrands: ['LEGO', 'Hasbro', 'Mattel', 'Fisher-Price'],
    badge: 'FUN TIME',
    badgeColor: 'bg-yellow-500',
  },
  {
    name: 'Automotive',
    icon: '🚗',
    slug: 'Automotive',
    subcategories: ['Car Accessories', 'Bike Accessories', 'Tools', 'Care Products', 'Electronics', 'Tires', 'Parts', 'GPS'],
    featured: false,
    banner: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=200&fit=crop',
    deal: 'Drive Safe Sale',
    topBrands: ['Bosch', '3M', 'Philips', 'Dunlop'],
    badge: 'ESSENTIALS',
    badgeColor: 'bg-gray-600',
  },
];

export default function Header() {
  const { getTotalPrice, getTotalItems } = useCartStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showCategoriesMenu, setShowCategoriesMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();
  const { data: session, status } = useSession();

  // Prevent hydration mismatch by only showing cart data after client-side mount
  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut({ redirect: false });
      setShowUserMenu(false);
      router.push('/');
      router.refresh();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.user-menu')) {
        setShowUserMenu(false);
      }
      if (!target.closest('.categories-menu')) {
        setShowCategoriesMenu(false);
      }
      if (!target.closest('.mobile-menu') && !target.closest('.mobile-menu-button')) {
        setShowMobileMenu(false);
      }
    };

    if (showUserMenu || showCategoriesMenu || showMobileMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showUserMenu, showCategoriesMenu, showMobileMenu]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (showMobileMenu) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showMobileMenu]);

  return (
    <header className="bg-yellow-brand sticky top-0 z-50 shadow-md">
      {/* Top Bar */}
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="md:hidden mobile-menu-button p-2 hover:bg-yellow-500 rounded-md transition-colors"
            aria-label="Menu"
          >
            <Menu className="w-6 h-6 text-gray-800" />
          </button>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="bg-black rounded-md p-2 rotate-45">
              <div className="bg-yellow-brand w-4 h-4 -rotate-45"></div>
            </div>
            <span className="text-xl md:text-2xl font-bold text-gray-800">Dzire ReMart</span>
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 w-full md:max-w-2xl">
            <form onSubmit={handleSearch} className="flex items-center bg-white rounded-md overflow-hidden shadow-sm w-full">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-4 py-2.5 outline-none text-sm"
              />
              <select className="hidden md:block px-4 py-2.5 border-l border-gray-200 text-sm outline-none bg-white">
                <option>All Categories</option>
                <option>Electronics</option>
                <option>Fashion</option>
                <option>Home & Garden</option>
                <option>Sports</option>
              </select>
              <button 
                type="submit"
                className="px-4 py-2.5 hover:bg-gray-50 transition-colors"
                aria-label="Search"
              >
                <Search className="w-5 h-5 text-gray-600" />
              </button>
            </form>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-3 md:gap-4">
            {/* User Menu */}
            {status === 'loading' ? (
              <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse"></div>
            ) : session ? (
              <div className="relative user-menu">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                  title="Account"
                >
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
                    {session.user?.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <span className="hidden md:inline text-sm font-medium">{session.user?.name || 'Account'}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
                </button>
                
                {/* Dropdown Menu */}
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                    <div className="px-4 py-2 border-b border-gray-200">
                      <p className="text-sm font-semibold text-gray-800">{session.user?.name}</p>
                      <p className="text-xs text-gray-500 truncate">{session.user?.email}</p>
                    </div>
                    <Link
                      href="/account"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <User className="w-4 h-4" />
                      My Account
                    </Link>
                    <Link
                      href="/orders"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      My Orders
                    </Link>
                    <Link
                      href="/wishlist"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <Heart className="w-4 h-4" />
                      Wishlist
                    </Link>
                    <div className="border-t border-gray-200 my-1"></div>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                title="Login"
              >
                <LogIn className="w-5 h-5" />
                <span className="hidden md:inline text-sm">Login</span>
              </Link>
            )}
            
            <Link href="/wishlist" className="flex items-center gap-2 hover:opacity-80 transition-opacity" title="Wishlist">
              <Heart className="w-5 h-5" />
              <span className="hidden md:inline text-sm">Wishlist</span>
            </Link>
            
            <Link href="/cart" className="flex items-center gap-2 bg-primary text-white px-3 md:px-4 py-2 md:py-2.5 rounded-md hover:bg-primary-dark transition-colors shadow-sm relative">
              <ShoppingCart className="w-5 h-5" />
              <div className="flex flex-col">
                <span className="text-xs hidden md:block">Cart</span>
                <span className="font-medium text-sm md:text-base">
                  {isClient ? formatIndianPrice(getTotalPrice()) : '₹0'}
                </span>
              </div>
              {isClient && getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-400 text-gray-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                  {getTotalItems()}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="bg-white border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 md:gap-6 py-3 text-sm overflow-x-auto">
            {/* Browse Categories Dropdown - Interactive Mega Menu */}
            <div className="relative categories-menu">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setShowCategoriesMenu(!showCategoriesMenu);
                }}
                onMouseEnter={() => setShowCategoriesMenu(true)}
                className={`flex items-center gap-2 px-3 py-2 rounded-md whitespace-nowrap transition-all ${
                  showCategoriesMenu 
                    ? 'bg-primary text-white' 
                    : 'text-gray-700 hover:text-primary hover:bg-gray-50'
                }`}
                type="button"
                aria-expanded={showCategoriesMenu}
                aria-label="Browse Categories Menu"
              >
                <Menu className="w-5 h-5" />
                <span className="font-medium">Browse Categories</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${showCategoriesMenu ? 'rotate-180' : ''}`} />
              </button>

              {/* Categories Mega Menu */}
              {showCategoriesMenu && (
                <div 
                  className="absolute left-0 mt-2 w-full md:w-[850px] bg-white rounded-xl shadow-2xl border border-gray-200 z-50 animate-scaleIn overflow-hidden"
                  onMouseLeave={() => {
                    // Only close on mouse leave for desktop
                    if (window.innerWidth >= 768) {
                      setShowCategoriesMenu(false);
                      setHoveredCategory(null);
                    }
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Mobile Close Button */}
                  <div className="md:hidden flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
                    <h3 className="text-lg font-bold text-gray-800">Browse Categories</h3>
                    <button
                      onClick={() => setShowCategoriesMenu(false)}
                      className="p-2 hover:bg-gray-200 rounded-full transition-colors"
                      aria-label="Close menu"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6">
                    {/* Left Column - Main Categories */}
                    <div className="col-span-1 md:border-r border-gray-200 md:pr-4">
                      <div className="mb-4">
                        <Link
                          href="/categories"
                          onClick={() => {
                            setShowCategoriesMenu(false);
                            setHoveredCategory(null);
                          }}
                          className="flex items-center gap-2 px-3 py-2 text-primary hover:bg-primary hover:text-white rounded-md transition-colors font-semibold"
                        >
                          <Menu className="w-5 h-5" />
                          All Categories
                        </Link>
                      </div>
                      <div className="space-y-1">
                        {categories.map((category) => (
                          <div
                            key={category.slug}
                            onMouseEnter={() => setHoveredCategory(category.slug)}
                            onClick={() => setHoveredCategory(category.slug)}
                            className="relative"
                          >
                            <Link
                              href={`/products?category=${category.slug}`}
                              onClick={(e) => {
                                // On mobile, first click shows subcategories
                                if (window.innerWidth < 768 && hoveredCategory !== category.slug) {
                                  e.preventDefault();
                                  setHoveredCategory(category.slug);
                                } else {
                                  // On desktop or second click on mobile, navigate
                                  setShowCategoriesMenu(false);
                                  setHoveredCategory(null);
                                }
                              }}
                              className={`flex items-center gap-3 px-3 py-2.5 rounded-md transition-all ${
                                hoveredCategory === category.slug
                                  ? 'bg-primary text-white shadow-md'
                                  : 'text-gray-700 hover:bg-gray-100'
                              }`}
                            >
                              <span className="text-xl">{category.icon}</span>
                              <span className="font-medium flex-1">{category.name}</span>
                              <ChevronDown className={`w-4 h-4 -rotate-90 transition-transform ${
                                hoveredCategory === category.slug ? 'rotate-0' : ''
                              }`} />
                            </Link>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Right Column - Amazon-Style Enhanced View */}
                    <div className="col-span-1 md:col-span-2">
                      {hoveredCategory ? (
                        <div className="animate-fadeIn">
                          {(() => {
                            const category = categories.find(c => c.slug === hoveredCategory);
                            if (!category) return null;
                            
                            return (
                              <>
                                {/* Category Banner with Deal */}
                                <div className="relative mb-4 rounded-lg overflow-hidden group">
                                  <div 
                                    className="h-32 bg-cover bg-center relative"
                                    style={{ backgroundImage: `url(${category.banner})` }}
                                  >
                                    <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30 group-hover:from-black/60 group-hover:to-black/20 transition-all"></div>
                                    <div className="absolute inset-0 flex flex-col justify-center px-4">
                                      <div className="flex items-center gap-3 mb-2">
                                        <span className="text-4xl drop-shadow-lg">{category.icon}</span>
                                        <div>
                                          <h3 className="text-2xl font-bold text-white drop-shadow-lg">
                                            {category.name}
                                          </h3>
                                          <p className="text-yellow-300 text-sm font-semibold">
                                            {category.deal}
                                          </p>
                                        </div>
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <span className={`${category.badgeColor} text-white text-xs font-bold px-2 py-1 rounded`}>
                                          {category.badge}
                                        </span>
                                        <Link
                                          href={`/products?category=${hoveredCategory}`}
                                          onClick={() => setShowCategoriesMenu(false)}
                                          className="text-white hover:text-yellow-300 text-xs font-medium flex items-center gap-1 transition-colors"
                                        >
                                          Shop Now →
                                        </Link>
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                {/* Top Brands - Amazon Style */}
                                <div className="mb-4 pb-3 border-b border-gray-200">
                                  <h4 className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider flex items-center gap-2">
                                    <span className="text-yellow-500">★</span>
                                    Top Brands
                                  </h4>
                                  <div className="flex flex-wrap gap-2">
                                    {category.topBrands.map((brand) => (
                                      <Link
                                        key={brand}
                                        href={`/products?category=${hoveredCategory}`}
                                        onClick={() => setShowCategoriesMenu(false)}
                                        className="px-3 py-1.5 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-primary hover:text-white rounded-full transition-all border border-gray-200 hover:border-primary"
                                      >
                                        {brand}
                                      </Link>
                                    ))}
                                  </div>
                                </div>

                                {/* Subcategories Grid - Enhanced */}
                                <div className="mb-4">
                                  <h4 className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wider flex items-center gap-2">
                                    <span>🔥</span>
                                    Shop by Category
                                  </h4>
                                  <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto custom-scrollbar">
                                    {category.subcategories.map((sub, index) => (
                                      <Link
                                        key={sub}
                                        href={`/products?category=${hoveredCategory}`}
                                        onClick={() => setShowCategoriesMenu(false)}
                                        className="group px-3 py-2.5 text-sm text-gray-700 hover:text-primary hover:bg-gradient-to-r hover:from-primary/5 hover:to-primary/10 rounded-md transition-all border border-gray-200 hover:border-primary hover:shadow-sm flex items-center justify-between"
                                      >
                                        <span className="font-medium">{sub}</span>
                                        <svg className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                        </svg>
                                      </Link>
                                    ))}
                                  </div>
                                </div>

                                {/* Quick Actions - Amazon Style */}
                                <div className="grid grid-cols-2 gap-2">
                                  <Link
                                    href={`/products?category=${hoveredCategory}&sort=price`}
                                    onClick={() => setShowCategoriesMenu(false)}
                                    className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-gray-700 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors border border-blue-200"
                                  >
                                    <span>💰</span>
                                    <span>Best Prices</span>
                                  </Link>
                                  <Link
                                    href={`/products?category=${hoveredCategory}&sort=rating`}
                                    onClick={() => setShowCategoriesMenu(false)}
                                    className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-gray-700 bg-yellow-50 hover:bg-yellow-100 rounded-md transition-colors border border-yellow-200"
                                  >
                                    <span>⭐</span>
                                    <span>Top Rated</span>
                                  </Link>
                                  <Link
                                    href={`/products?category=${hoveredCategory}&sort=new`}
                                    onClick={() => setShowCategoriesMenu(false)}
                                    className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-gray-700 bg-green-50 hover:bg-green-100 rounded-md transition-colors border border-green-200"
                                  >
                                    <span>✨</span>
                                    <span>New Arrivals</span>
                                  </Link>
                                  <Link
                                    href={`/products?category=${hoveredCategory}`}
                                    onClick={() => setShowCategoriesMenu(false)}
                                    className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-white bg-primary hover:bg-primary-dark rounded-md transition-colors shadow-sm"
                                  >
                                    <span>🛍️</span>
                                    <span>View All</span>
                                  </Link>
                                </div>
                              </>
                            );
                          })()}
                        </div>
                      ) : (
                        <div className="h-full">
                          {/* Amazon-Style Default View */}
                          <div className="mb-4">
                            <h3 className="text-lg font-bold text-gray-800 mb-2 flex items-center gap-2">
                              <span className="text-2xl">🎯</span>
                              Trending Now
                            </h3>
                            <p className="text-sm text-gray-600 mb-4">
                              Hover over a category to explore products, brands, and deals
                            </p>
                          </div>

                          {/* Featured Quick Links */}
                          <div className="grid grid-cols-2 gap-3 mb-4">
                            <Link
                              href="/products?sort=rating&order=desc"
                              onClick={() => setShowCategoriesMenu(false)}
                              className="group relative overflow-hidden rounded-lg border border-gray-200 hover:border-primary transition-all hover:shadow-md"
                            >
                              <div className="p-4 bg-gradient-to-br from-yellow-50 to-orange-50 group-hover:from-yellow-100 group-hover:to-orange-100 transition-all">
                                <div className="text-3xl mb-2">⭐</div>
                                <h4 className="font-bold text-gray-800 mb-1">Best Sellers</h4>
                                <p className="text-xs text-gray-600">Top rated products</p>
                              </div>
                            </Link>

                            <Link
                              href="/products?sort=new"
                              onClick={() => setShowCategoriesMenu(false)}
                              className="group relative overflow-hidden rounded-lg border border-gray-200 hover:border-primary transition-all hover:shadow-md"
                            >
                              <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 group-hover:from-blue-100 group-hover:to-cyan-100 transition-all">
                                <div className="text-3xl mb-2">✨</div>
                                <h4 className="font-bold text-gray-800 mb-1">New Arrivals</h4>
                                <p className="text-xs text-gray-600">Latest products</p>
                              </div>
                            </Link>

                            <Link
                              href="/products?discount=true"
                              onClick={() => setShowCategoriesMenu(false)}
                              className="group relative overflow-hidden rounded-lg border border-gray-200 hover:border-primary transition-all hover:shadow-md"
                            >
                              <div className="p-4 bg-gradient-to-br from-red-50 to-pink-50 group-hover:from-red-100 group-hover:to-pink-100 transition-all">
                                <div className="text-3xl mb-2">🔥</div>
                                <h4 className="font-bold text-gray-800 mb-1">Hot Deals</h4>
                                <p className="text-xs text-gray-600">Save big today</p>
                              </div>
                            </Link>

                            <Link
                              href="/categories"
                              onClick={() => setShowCategoriesMenu(false)}
                              className="group relative overflow-hidden rounded-lg border border-gray-200 hover:border-primary transition-all hover:shadow-md"
                            >
                              <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 group-hover:from-green-100 group-hover:to-emerald-100 transition-all">
                                <div className="text-3xl mb-2">🎁</div>
                                <h4 className="font-bold text-gray-800 mb-1">All Categories</h4>
                                <p className="text-xs text-gray-600">Browse everything</p>
                              </div>
                            </Link>
                          </div>

                          {/* Popular Searches */}
                          <div className="pt-3 border-t border-gray-200">
                            <h4 className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">
                              🔍 Popular Searches
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {['Smartphones', 'Laptops', 'Fashion', 'Home Decor', 'Fitness', 'Books'].map((search) => (
                                <Link
                                  key={search}
                                  href={`/search?q=${search}`}
                                  onClick={() => setShowCategoriesMenu(false)}
                                  className="px-3 py-1.5 text-xs text-gray-600 bg-gray-100 hover:bg-primary hover:text-white rounded-full transition-all"
                                >
                                  {search}
                                </Link>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Bottom Quick Links - Amazon Style */}
                  <div className="border-t border-gray-200 px-6 py-4 bg-gradient-to-r from-gray-50 to-gray-100">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
                      {/* Quick Access Links */}
                      <div className="flex flex-wrap gap-2">
                        <Link
                          href="/products?sort=new"
                          onClick={() => setShowCategoriesMenu(false)}
                          className="group flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 bg-white hover:bg-primary hover:text-white rounded-md transition-all border border-gray-200 hover:border-primary shadow-sm"
                        >
                          <span className="group-hover:scale-110 transition-transform">✨</span>
                          <span>New Arrivals</span>
                        </Link>
                        <Link
                          href="/products?sort=rating&order=desc"
                          onClick={() => setShowCategoriesMenu(false)}
                          className="group flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 bg-white hover:bg-primary hover:text-white rounded-md transition-all border border-gray-200 hover:border-primary shadow-sm"
                        >
                          <span className="group-hover:scale-110 transition-transform">⭐</span>
                          <span>Top Rated</span>
                        </Link>
                        <Link
                          href="/products?discount=true"
                          onClick={() => setShowCategoriesMenu(false)}
                          className="group flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 bg-white hover:bg-red-500 hover:text-white rounded-md transition-all border border-gray-200 hover:border-red-500 shadow-sm"
                        >
                          <span className="group-hover:scale-110 transition-transform">🔥</span>
                          <span>Hot Deals</span>
                        </Link>
                        <Link
                          href="/products?sort=price&order=asc"
                          onClick={() => setShowCategoriesMenu(false)}
                          className="group flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 bg-white hover:bg-green-500 hover:text-white rounded-md transition-all border border-gray-200 hover:border-green-500 shadow-sm"
                        >
                          <span className="group-hover:scale-110 transition-transform">💰</span>
                          <span>Best Prices</span>
                        </Link>
                      </div>

                      {/* View All Button */}
                      <Link
                        href="/products"
                        onClick={() => setShowCategoriesMenu(false)}
                        className="flex items-center gap-2 px-4 py-2 bg-primary text-white hover:bg-primary-dark rounded-md transition-all shadow-sm text-sm font-semibold whitespace-nowrap"
                      >
                        <span>Shop All Products</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </Link>
                    </div>

                    {/* Additional Amazon-Style Info */}
                    <div className="mt-3 pt-3 border-t border-gray-300 flex items-center justify-between text-xs text-gray-600">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <span>🚚</span>
                          <span>Free Delivery on orders above ₹499</span>
                        </span>
                        <span className="hidden md:flex items-center gap-1">
                          <span>↩️</span>
                          <span>Easy Returns</span>
                        </span>
                      </div>
                      <span className="text-primary font-medium hover:underline cursor-pointer">
                        Learn More →
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <Link href="/" className="text-gray-700 hover:text-primary transition-colors whitespace-nowrap">
              Home
            </Link>
            
            <Link href="/products" className="text-gray-700 hover:text-primary transition-colors whitespace-nowrap">
              Products
            </Link>
            
            <Link href="/categories" className="text-gray-700 hover:text-primary transition-colors whitespace-nowrap">
              Categories
            </Link>
            
            <Link href="/orders" className="text-gray-700 hover:text-primary transition-colors whitespace-nowrap">
              Orders
            </Link>
            
            <Link href="/about" className="text-gray-700 hover:text-primary transition-colors whitespace-nowrap">
              About
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {showMobileMenu && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setShowMobileMenu(false)}
        ></div>
      )}

      {/* Mobile Menu Sidebar */}
      <div
        className={`mobile-menu fixed top-0 left-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 md:hidden ${
          showMobileMenu ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Mobile Menu Header */}
          <div className="bg-yellow-brand p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-black rounded-md p-2 rotate-45">
                <div className="bg-yellow-brand w-4 h-4 -rotate-45"></div>
              </div>
                  <span className="text-xl font-bold text-gray-800">Dzire ReMart</span>
            </div>
            <button
              onClick={() => setShowMobileMenu(false)}
              className="p-2 hover:bg-yellow-500 rounded-md transition-colors"
              aria-label="Close menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* User Info */}
          <div className="p-4 bg-gray-50 border-b">
            {session ? (
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {session.user?.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{session.user?.name}</p>
                  <p className="text-sm text-gray-600">{session.user?.email}</p>
                </div>
              </div>
            ) : (
              <Link
                href="/login"
                onClick={() => setShowMobileMenu(false)}
                className="flex items-center gap-2 text-primary font-semibold"
              >
                <LogIn className="w-5 h-5" />
                Sign In / Register
              </Link>
            )}
          </div>

          {/* Mobile Search */}
          <div className="p-4 border-b">
            <form onSubmit={(e) => { handleSearch(e); setShowMobileMenu(false); }}>
              <div className="flex items-center bg-gray-100 rounded-lg overflow-hidden">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-4 py-2.5 bg-transparent outline-none text-sm"
                />
                <button type="submit" className="px-4 py-2.5">
                  <Search className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </form>
          </div>

          {/* Navigation Links */}
          <div className="flex-1 overflow-y-auto">
            <nav className="py-2">
              <Link
                href="/"
                onClick={() => setShowMobileMenu(false)}
                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
              >
                <span className="text-xl">🏠</span>
                <span className="font-medium text-gray-800">Home</span>
              </Link>

              {/* Categories Section */}
              <div className="px-4 py-2 bg-gray-50 border-y my-2">
                <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Categories</p>
              </div>
              
              <Link
                href="/categories"
                onClick={() => setShowMobileMenu(false)}
                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
              >
                <span className="text-xl">📋</span>
                <span className="font-medium text-gray-800">All Categories</span>
              </Link>
              
              <Link
                href="/products?category=Electronics"
                onClick={() => setShowMobileMenu(false)}
                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
              >
                <span className="text-xl">📱</span>
                <span className="text-gray-700">Electronics</span>
              </Link>
              
              <Link
                href="/products?category=Fashion"
                onClick={() => setShowMobileMenu(false)}
                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
              >
                <span className="text-xl">👕</span>
                <span className="text-gray-700">Fashion</span>
              </Link>
              
              <Link
                href="/products?category=Home"
                onClick={() => setShowMobileMenu(false)}
                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
              >
                <span className="text-xl">🏠</span>
                <span className="text-gray-700">Home & Garden</span>
              </Link>
              
              <Link
                href="/products?category=Sports"
                onClick={() => setShowMobileMenu(false)}
                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
              >
                <span className="text-xl">⚽</span>
                <span className="text-gray-700">Sports & Fitness</span>
              </Link>

              {/* Other Links */}
              <div className="px-4 py-2 bg-gray-50 border-y my-2">
                <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Quick Links</p>
              </div>

              <Link
                href="/products"
                onClick={() => setShowMobileMenu(false)}
                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
              >
                <span className="text-xl">🛍️</span>
                <span className="text-gray-700">All Products</span>
              </Link>

              <Link
                href="/orders"
                onClick={() => setShowMobileMenu(false)}
                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
              >
                <span className="text-xl">📦</span>
                <span className="text-gray-700">My Orders</span>
              </Link>

              <Link
                href="/wishlist"
                onClick={() => setShowMobileMenu(false)}
                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
              >
                <span className="text-xl">❤️</span>
                <span className="text-gray-700">Wishlist</span>
              </Link>

              <Link
                href="/about"
                onClick={() => setShowMobileMenu(false)}
                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
              >
                <span className="text-xl">ℹ️</span>
                <span className="text-gray-700">About Us</span>
              </Link>
            </nav>
          </div>

          {/* Bottom Actions */}
          {session && (
            <div className="p-4 border-t bg-gray-50">
              <button
                onClick={() => {
                  handleLogout();
                  setShowMobileMenu(false);
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium"
              >
                <LogOut className="w-5 h-5" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
