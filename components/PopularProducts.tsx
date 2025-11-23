'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';
import { Product } from '@/types';

export default function PopularProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Use absolute URL in production, relative in development
      const apiUrl = '/api/products?limit=10&sort=rating&order=desc';
      const response = await fetch(apiUrl, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        cache: 'no-store', // Ensure fresh data
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('API Response:', data); // Debug log
      
      if (data && data.products && Array.isArray(data.products) && data.products.length > 0) {
        // Transform database products to match Product type
        const transformedProducts: Product[] = data.products.map((p: any) => ({
          id: String(p._id || p.id),
          name: p.name || 'Unnamed Product',
          price: Number(p.price) || 0,
          originalPrice: p.originalPrice ? Number(p.originalPrice) : undefined,
          image: p.images?.[0] || p.image || 'https://via.placeholder.com/400',
          rating: Number(p.rating) || 0,
          reviews: Number(p.reviewsCount || p.reviews || 0),
          inStock: p.inStock !== false && (p.stockQuantity || 0) > 0,
          category: p.categoryName || p.category || 'Uncategorized',
        }));
        console.log('Transformed products:', transformedProducts.length); // Debug log
        setProducts(transformedProducts);
        setError(null); // Clear any previous errors
      } else {
        console.warn('No products found in API response, using fallback');
        // Fallback to sample products if database is empty
        setProducts(getSampleProducts());
      }
    } catch (err: any) {
      console.error('Error fetching products:', err);
      const errorMsg = err.message || 'Unknown error';
      setError(`Failed to load products: ${errorMsg}`);
      // Fallback to sample products on error
      setProducts(getSampleProducts());
    } finally {
      setLoading(false);
    }
  };

  const getSampleProducts = (): Product[] => [
    {
      id: '1',
      name: 'Llama Active camera',
      price: 340.0,
      originalPrice: 390.0,
      image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400',
      rating: 4,
      reviews: 0,
      inStock: false,
      category: 'Electronics',
      variations: ['Select variation'],
    },
    {
      id: '2',
      name: 'Charging Dock Stand Station Charger Holder...',
      price: 88.88,
      image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400',
      rating: 5,
      reviews: 0,
      inStock: true,
      category: 'Accessories',
    },
    {
      id: '3',
      name: 'Dynovath 24" Boys Tony Hawk Aftermath Bike',
      price: 143.99,
      image: 'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=400',
      rating: 4,
      reviews: 0,
      inStock: true,
      category: 'Sports',
    },
    {
      id: '4',
      name: "Emporio Armani Women's Retro Two-...",
      price: 169.98,
      image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400',
      rating: 5,
      reviews: 0,
      inStock: true,
      category: 'Fashion',
    },
    {
      id: '5',
      name: 'Burberry Beige Cynthia Trench Dress',
      price: 380.99,
      image: 'https://images.unsplash.com/photo-1496217590455-aa63a8350eea?w=400',
      rating: 4,
      reviews: 0,
      inStock: true,
      category: 'Fashion',
    },
  ];
  return (
    <section className="py-8 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Popular</h2>
          <div className="flex gap-2">
            <button className="p-2 border border-gray-300 rounded-md hover:bg-gray-50">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="p-2 border border-gray-300 rounded-md hover:bg-gray-50">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <p className="text-gray-600 mt-2">Loading products...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-600">No products found</p>
            {error && (
              <p className="text-red-600 text-sm mt-2">{error}</p>
            )}
            <p className="text-sm text-gray-500 mt-2">
              <a href="/api/seed" className="text-blue-600 hover:underline">
                Seed database with sample products
              </a>
            </p>
          </div>
        ) : (
          <>
            {error && (
              <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
                <p className="text-yellow-800 text-sm">{error}</p>
                <p className="text-yellow-600 text-xs mt-1">Showing available products</p>
              </div>
            )}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          </>
        )}
      </div>
    </section>
  );
}
