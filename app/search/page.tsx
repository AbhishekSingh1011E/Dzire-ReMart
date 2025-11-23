'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { Search } from 'lucide-react';
import { Product } from '@/types';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (query) {
      searchProducts();
    } else {
      setLoading(false);
    }
  }, [query]);

  const searchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`/api/products?search=${encodeURIComponent(query)}`, {
        cache: 'no-store',
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data && data.products && Array.isArray(data.products)) {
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
        setProducts(transformedProducts);
      } else {
        setProducts([]);
      }
    } catch (err: any) {
      console.error('Error searching products:', err);
      setError(err.message || 'Failed to search products');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Search Results</h1>
          <p className="text-gray-600">
            {loading ? 'Searching...' : `${products.length} results for "${query}"`}
          </p>
        </div>

        {loading ? (
          <div className="text-center py-16">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p className="text-gray-600 mt-4">Searching products...</p>
              </div>
        ) : error ? (
          <div className="text-center py-16 bg-white rounded-lg shadow-sm">
            <p className="text-red-600 text-lg mb-2">{error}</p>
            <p className="text-gray-500">Please try again</p>
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-lg shadow-sm">
            <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold mb-2">No products found</h2>
            <p className="text-gray-600 mb-6">
              {query ? `No results for "${query}". Try different keywords or browse our categories.` : 'Please enter a search query'}
            </p>
            <button
              onClick={() => window.history.back()}
              className="bg-primary text-white px-6 py-2 rounded-md hover:bg-primary-dark transition-colors"
            >
              Go Back
            </button>
          </div>
        )}
      </div>
    </div>
  );
}




