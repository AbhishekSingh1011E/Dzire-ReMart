'use client';

import { Heart } from 'lucide-react';
import Link from 'next/link';

export default function WishlistPage() {
  // In a real app, this would come from a wishlist store similar to cart
  const wishlistItems: any[] = [];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">My Wishlist</h1>

      {wishlistItems.length === 0 ? (
        <div className="max-w-md mx-auto text-center py-16">
          <Heart className="w-24 h-24 mx-auto text-gray-300 mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Your wishlist is empty</h2>
          <p className="text-gray-600 mb-6">Save items you love for later!</p>
          <Link
            href="/"
            className="inline-block bg-primary text-white px-8 py-3 rounded-md hover:bg-primary-dark transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Wishlist items would be displayed here */}
        </div>
      )}
    </div>
  );
}
