'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Smartphone, 
  Laptop, 
  Headphones, 
  Tv, 
  Home, 
  Utensils,
  Shirt,
  Book,
  Dumbbell,
  Sparkles,
  Package
} from 'lucide-react';

interface Category {
  name: string;
  count: number;
  icon: JSX.Element;
  color: string;
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  // Define categories with their icons
  const categoryConfig: { [key: string]: { icon: JSX.Element; color: string } } = {
    'Electronics': { icon: <Smartphone className="w-8 h-8" />, color: 'bg-blue-100 text-blue-600' },
    'Clothing': { icon: <Shirt className="w-8 h-8" />, color: 'bg-purple-100 text-purple-600' },
    'Books': { icon: <Book className="w-8 h-8" />, color: 'bg-orange-100 text-orange-600' },
    'Home & Kitchen': { icon: <Home className="w-8 h-8" />, color: 'bg-green-100 text-green-600' },
    'Sports': { icon: <Dumbbell className="w-8 h-8" />, color: 'bg-red-100 text-red-600' },
    'Beauty': { icon: <Sparkles className="w-8 h-8" />, color: 'bg-pink-100 text-pink-600' },
    'Default': { icon: <Package className="w-8 h-8" />, color: 'bg-gray-100 text-gray-600' },
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/products?limit=100', {
        cache: 'no-store',
      });

      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }

      const data = await response.json();

      if (data && data.products && Array.isArray(data.products)) {
        // Count products per category
        const categoryCount: { [key: string]: number } = {};
        
        data.products.forEach((product: any) => {
          const category = product.category || product.categoryName || 'Other';
          categoryCount[category] = (categoryCount[category] || 0) + 1;
        });

        // Create category objects with icons
        const categoryList: Category[] = Object.entries(categoryCount).map(([name, count]) => ({
          name,
          count,
          icon: categoryConfig[name]?.icon || categoryConfig['Default'].icon,
          color: categoryConfig[name]?.color || categoryConfig['Default'].color,
        }));

        // Sort by count (most products first)
        categoryList.sort((a, b) => b.count - a.count);
        
        setCategories(categoryList);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Shop by Category
          </h1>
          <p className="text-gray-600">
            Browse products by category to find exactly what you're looking for
          </p>
        </div>

        {/* Categories Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg p-6 animate-pulse">
                <div className="w-16 h-16 bg-gray-200 rounded-lg mb-4 mx-auto"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-20 mx-auto"></div>
              </div>
            ))}
          </div>
        ) : categories.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg shadow-sm">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold mb-2">No categories found</h2>
            <p className="text-gray-600 mb-6">
              We're adding new products and categories soon!
            </p>
            <Link
              href="/products"
              className="inline-block bg-primary text-white px-6 py-3 rounded-md hover:bg-primary-dark transition-colors"
            >
              Browse All Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={`/products?category=${encodeURIComponent(category.name)}`}
                className="group bg-white rounded-lg p-6 hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-primary"
              >
                <div className={`${category.color} w-16 h-16 rounded-lg flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform`}>
                  {category.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-800 text-center mb-2 group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-500 text-center">
                  {category.count} {category.count === 1 ? 'product' : 'products'}
                </p>
              </Link>
            ))}
          </div>
        )}

        {/* Browse All Link */}
        {categories.length > 0 && (
          <div className="mt-12 text-center">
            <Link
              href="/products"
              className="inline-block bg-gray-800 text-white px-8 py-3 rounded-md hover:bg-gray-900 transition-colors"
            >
              Browse All Products
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

