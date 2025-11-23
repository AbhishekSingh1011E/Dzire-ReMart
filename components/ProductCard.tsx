'use client';

import { Star, ShoppingCart, Plus, Minus } from 'lucide-react';
import { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { useState } from 'react';
import Link from 'next/link';
import { formatIndianPrice } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem, items, updateQuantity } = useCartStore();
  const [quantity, setQuantity] = useState(1);
  const cartItem = items.find(item => item.id === product.id);

  const handleAddToCart = () => {
    addItem(product);
  };

  const handleIncrement = () => {
    if (cartItem) {
      updateQuantity(product.id, cartItem.quantity + 1);
    } else {
      setQuantity(q => q + 1);
    }
  };

  const handleDecrement = () => {
    if (cartItem && cartItem.quantity > 1) {
      updateQuantity(product.id, cartItem.quantity - 1);
    } else if (!cartItem && quantity > 1) {
      setQuantity(q => q - 1);
    }
  };

  return (
    <div className="bg-white rounded-lg p-4 hover:shadow-lg transition-shadow">
      {/* Product Image */}
      <Link href={`/product/${product.id}`}>
        <div className="relative aspect-square mb-3 bg-gray-50 rounded-lg overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform"
          />
        </div>
      </Link>

      {/* Product Info */}
      <Link href={`/product/${product.id}`}>
        <h3 className="font-medium text-gray-800 mb-2 line-clamp-2 hover:text-primary">
          {product.name}
        </h3>
      </Link>

      {/* Price */}
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg font-bold text-gray-800">
          {formatIndianPrice(product.price)}
        </span>
        {product.originalPrice && (
          <span className="text-sm text-gray-400 line-through">
            {formatIndianPrice(product.originalPrice)}
          </span>
        )}
      </div>

      {/* Stock Status */}
      {!product.inStock && (
        <p className="text-red-500 text-sm mb-2">Out of Stock</p>
      )}

      {/* Rating */}
      <div className="flex items-center gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-3 h-3 ${
              i < Math.floor(product.rating)
                ? 'fill-yellow-400 text-yellow-400'
                : 'fill-gray-200 text-gray-200'
            }`}
          />
        ))}
      </div>

      {/* Variations */}
      {product.variations && product.variations.length > 0 && (
        <button className="text-sm text-primary border border-primary px-3 py-1 rounded mb-3 hover:bg-primary hover:text-white transition-colors">
          Select variation
        </button>
      )}

      {/* Quantity and Add to Cart */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center border border-gray-300 rounded-md">
          <button
            onClick={handleDecrement}
            className="p-2 hover:bg-gray-50"
            disabled={!product.inStock}
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="px-3 py-1 min-w-[40px] text-center">
            {cartItem ? cartItem.quantity : quantity}
          </span>
          <button
            onClick={handleIncrement}
            className="p-2 hover:bg-gray-50"
            disabled={!product.inStock}
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <button
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className="flex-1 bg-primary text-white p-2 rounded-md hover:bg-primary-dark transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          <ShoppingCart className="w-5 h-5 mx-auto" />
        </button>
      </div>
    </div>
  );
}
