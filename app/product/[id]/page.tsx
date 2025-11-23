'use client';

import { useParams } from 'next/navigation';
import { 
  Star, ShoppingCart, Heart, Share2, Truck, Shield, RotateCcw, Plus, Minus, 
  ZoomIn, Check, X, ChevronLeft, ChevronRight, Package, Award, Clock
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCartStore } from '@/store/cartStore';
import Link from 'next/link';
import { formatIndianPrice } from '@/lib/utils';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/types';

interface ProductDetail {
  _id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  subCategory?: string;
  images: string[];
  brand: string;
  inStock: boolean;
  stockQuantity: number;
  rating: number;
  reviewsCount: number;
  features: string[];
  specifications?: Record<string, string>;
  tags: string[];
}

type TabType = 'description' | 'specifications' | 'reviews';

export default function ProductDetail() {
  const params = useParams();
  const productId = params.id as string;
  
  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState<TabType>('description');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageZoom, setImageZoom] = useState(false);
  const [addToCartSuccess, setAddToCartSuccess] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  
  const { addItem } = useCartStore();

  // Fetch product data
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`/api/products/${productId}`);
        
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          const errorMessage = errorData.error || errorData.details || 'Product not found';
          throw new Error(errorMessage);
        }
        
        const data = await response.json();
        setProduct(data);
        
        // Fetch related products
        if (data.category) {
          const relatedResponse = await fetch(`/api/products?category=${data.category}&limit=4`);
          const relatedData = await relatedResponse.json();
          const transformed = relatedData.products
            ?.filter((p: any) => p._id !== data._id)
            .slice(0, 4)
            .map((p: any) => ({
              id: p._id || p.id,
              name: p.name,
              price: p.price,
              originalPrice: p.originalPrice || p.price,
              image: p.images?.[0] || p.image || 'https://via.placeholder.com/400',
              rating: p.rating || 0,
              reviews: p.reviewsCount || p.reviews || 0,
              inStock: p.inStock !== false && (p.stockQuantity || 0) > 0,
              category: p.categoryName || p.category || 'Uncategorized',
            })) || [];
          setRelatedProducts(transformed);
        }
      } catch (err: any) {
        console.error('Error fetching product:', err);
        const errorMessage = err?.message || 'Failed to load product';
        if (errorMessage.includes('MongoDB') || errorMessage.includes('connection')) {
          setError('Database connection failed. Please ensure MongoDB is running. See FIX_MONGODB_ERROR.md for help.');
        } else if (response?.status === 404) {
          setError('Product not found');
        } else {
          setError(errorMessage);
        }
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  const handleAddToCart = () => {
    if (!product) return;
    
    const productToAdd: Product = {
      id: product._id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.images?.[0] || 'https://via.placeholder.com/400',
      rating: product.rating,
      reviews: product.reviewsCount,
      inStock: product.inStock,
      category: product.category,
    };

    for (let i = 0; i < quantity; i++) {
      addItem(productToAdd);
    }
    
    setAddToCartSuccess(true);
    setTimeout(() => setAddToCartSuccess(false), 3000);
  };

  const handleShare = async () => {
    if (navigator.share && product) {
      try {
        await navigator.share({
          title: product.name,
          text: product.description,
          url: window.location.href,
        });
      } catch (err) {
        // User cancelled or error
      }
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    // TODO: Implement wishlist API call
  };

  const nextImage = () => {
    if (product && product.images.length > 0) {
      setSelectedImage((prev) => (prev + 1) % product.images.length);
    }
  };

  const prevImage = () => {
    if (product && product.images.length > 0) {
      setSelectedImage((prev) => (prev - 1 + product.images.length) % product.images.length);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-8"></div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-gray-200 rounded-lg aspect-square"></div>
            <div className="space-y-4">
              <div className="h-8 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              <div className="h-12 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    const isDatabaseError = error?.includes('MongoDB') || error?.includes('Database connection');
    
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <X className="w-16 h-16 mx-auto text-red-500 mb-4" />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {isDatabaseError ? 'Database Connection Error' : 'Product Not Found'}
        </h2>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          {error || 'The product you are looking for does not exist.'}
        </p>
        {isDatabaseError && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 max-w-2xl mx-auto text-left">
            <p className="text-sm text-yellow-800 mb-2">
              <strong>Quick Fix:</strong> MongoDB is not connected. To fix this:
            </p>
            <ol className="text-sm text-yellow-700 list-decimal list-inside space-y-1">
              <li>Install MongoDB: See <code className="bg-yellow-100 px-1 rounded">DOWNLOAD_MONGODB.md</code></li>
              <li>Or use MongoDB Atlas: See <code className="bg-yellow-100 px-1 rounded">FIX_MONGODB_ERROR.md</code></li>
              <li>Restart your server after MongoDB is running</li>
            </ol>
          </div>
        )}
        <div className="flex gap-4 justify-center">
          <Link
            href="/"
            className="inline-block bg-primary text-white px-6 py-3 rounded-md hover:bg-primary-dark transition-colors"
          >
            Continue Shopping
          </Link>
          {isDatabaseError && (
            <Link
              href="/api/seed"
              className="inline-block bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 transition-colors"
              target="_blank"
            >
              Seed Database (after MongoDB is running)
            </Link>
          )}
        </div>
      </div>
    );
  }

  const images = product.images && product.images.length > 0 
    ? product.images 
    : ['https://via.placeholder.com/800'];
  
  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
        <span>/</span>
        <Link href={`/search?category=${product.category}`} className="hover:text-primary transition-colors">
          {product.category}
        </Link>
        {product.subCategory && (
          <>
            <span>/</span>
            <span className="text-gray-600">{product.subCategory}</span>
          </>
        )}
        <span>/</span>
        <span className="text-gray-800 font-medium truncate max-w-md">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Product Images */}
        <div className="relative">
          <div 
            className="bg-white rounded-lg p-4 mb-4 relative overflow-hidden group cursor-zoom-in"
            onClick={() => setImageZoom(true)}
          >
            <img
              src={images[selectedImage]}
              alt={product.name}
              className="w-full aspect-square object-cover rounded-lg transition-transform group-hover:scale-105"
            />
            <div className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
              <ZoomIn className="w-5 h-5" />
            </div>
            
            {/* Image Navigation */}
            {images.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); prevImage(); }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-all opacity-0 group-hover:opacity-100"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); nextImage(); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-all opacity-0 group-hover:opacity-100"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>
          
          {/* Thumbnail Gallery */}
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`bg-white rounded-lg p-2 border-2 transition-all ${
                    selectedImage === idx 
                      ? 'border-primary scale-105 shadow-md' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img 
                    src={img} 
                    alt={`${product.name} view ${idx + 1}`} 
                    className="w-full aspect-square object-cover rounded" 
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="bg-white rounded-lg p-6 sticky top-4 h-fit">
          {/* Brand */}
          <div className="text-sm text-primary font-semibold mb-2">{product.brand}</div>
          
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.name}</h1>
          
          {/* Rating */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 transition-colors ${
                    i < Math.floor(product.rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'fill-gray-200 text-gray-200'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">
              {product.rating.toFixed(1)} ({product.reviewsCount.toLocaleString('en-IN')} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mb-6">
            <span className="text-4xl font-bold text-gray-800">{formatIndianPrice(product.price)}</span>
            {product.originalPrice && (
              <>
                <span className="text-xl text-gray-400 line-through">
                  {formatIndianPrice(product.originalPrice)}
                </span>
                <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-medium animate-pulse">
                  Save {discount}%
                </span>
              </>
            )}
          </div>

          {/* Stock Status */}
          <div className="mb-6">
            {product.inStock ? (
              <div className="flex items-center gap-2 text-green-600 font-medium">
                <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
                <span>In Stock ({product.stockQuantity} available)</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-red-600 font-medium">
                <X className="w-5 h-5" />
                <span>Out of Stock</span>
              </div>
            )}
          </div>

          {/* Quantity and Add to Cart */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border-2 border-gray-300 rounded-lg overflow-hidden">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:bg-gray-50 transition-colors disabled:opacity-50"
                disabled={quantity <= 1}
              >
                <Minus className="w-5 h-5" />
              </button>
              <span className="px-6 py-2 min-w-[60px] text-center font-medium text-lg">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.stockQuantity || 10, quantity + 1))}
                className="p-3 hover:bg-gray-50 transition-colors disabled:opacity-50"
                disabled={quantity >= (product.stockQuantity || 10)}
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`flex-1 py-3 px-6 rounded-lg font-medium flex items-center justify-center gap-2 transition-all ${
                addToCartSuccess
                  ? 'bg-green-500 text-white'
                  : 'bg-primary text-white hover:bg-primary-dark disabled:bg-gray-300 disabled:cursor-not-allowed'
              }`}
            >
              {addToCartSuccess ? (
                <>
                  <Check className="w-5 h-5" />
                  Added!
                </>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </>
              )}
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mb-6">
            <button
              onClick={handleWishlist}
              className={`flex-1 border-2 py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-all ${
                isWishlisted
                  ? 'border-red-500 bg-red-50 text-red-600'
                  : 'border-gray-300 hover:bg-gray-50'
              }`}
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500' : ''}`} />
              {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
            </button>
            <button
              onClick={handleShare}
              className="border-2 border-gray-300 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors"
              title="Share product"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          {/* Features */}
          <div className="border-t pt-6 space-y-4">
            <div className="flex items-center gap-3 text-sm">
              <Truck className="w-5 h-5 text-green-600 flex-shrink-0" />
              <span>Free delivery on orders over ₹500</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Shield className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <span>1 year warranty included</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <RotateCcw className="w-5 h-5 text-purple-600 flex-shrink-0" />
              <span>30-day return policy</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Package className="w-5 h-5 text-orange-600 flex-shrink-0" />
              <span>Secure packaging</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="bg-white rounded-lg p-6 mb-12">
        <div className="border-b mb-6">
          <div className="flex gap-6 overflow-x-auto">
            <button
              onClick={() => setActiveTab('description')}
              className={`pb-4 px-2 border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'description'
                  ? 'border-primary text-primary font-medium'
                  : 'border-transparent text-gray-600 hover:text-primary'
              }`}
            >
              Description
            </button>
            <button
              onClick={() => setActiveTab('specifications')}
              className={`pb-4 px-2 border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'specifications'
                  ? 'border-primary text-primary font-medium'
                  : 'border-transparent text-gray-600 hover:text-primary'
              }`}
            >
              Specifications
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-4 px-2 border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'reviews'
                  ? 'border-primary text-primary font-medium'
                  : 'border-transparent text-gray-600 hover:text-primary'
              }`}
            >
              Reviews ({product.reviewsCount.toLocaleString('en-IN')})
            </button>
          </div>
        </div>

        <div className="min-h-[200px]">
          {activeTab === 'description' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{product.description}</p>
              </div>
              {product.features && product.features.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-xl font-bold mb-4">Key Features</h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-primary mt-1 flex-shrink-0">✓</span>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {activeTab === 'specifications' && (
            <div className="animate-fadeIn">
              {product.specifications && Object.keys(product.specifications).length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <tbody className="divide-y divide-gray-200">
                      {Object.entries(product.specifications).map(([key, value], idx) => (
                        <tr key={idx} className="hover:bg-gray-50 transition-colors">
                          <td className="py-3 px-4 font-medium text-gray-700 w-1/3">{key}</td>
                          <td className="py-3 px-4 text-gray-600">{value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <Award className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>Specifications not available</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="animate-fadeIn">
              <div className="text-center py-12">
                <Star className="w-16 h-16 mx-auto mb-4 text-yellow-400" />
                <h3 className="text-xl font-bold mb-2">Customer Reviews</h3>
                <p className="text-gray-600 mb-6">
                  Average Rating: <span className="font-bold text-primary">{product.rating.toFixed(1)}</span> / 5.0
                </p>
                <p className="text-gray-500">
                  Reviews feature coming soon! Be the first to review this product.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct.id} product={relatedProduct} />
            ))}
          </div>
        </div>
      )}

      {/* Image Zoom Modal */}
      {imageZoom && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setImageZoom(false)}
        >
          <button
            onClick={() => setImageZoom(false)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={images[selectedImage]}
            alt={product.name}
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
