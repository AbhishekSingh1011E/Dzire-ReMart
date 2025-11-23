'use client';

import { User, Package, Heart, MapPin, CreditCard, Settings } from 'lucide-react';
import Link from 'next/link';

export default function AccountPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">My Account</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Profile */}
        <Link href="/account/profile" className="bg-white rounded-lg p-6 hover:shadow-lg transition-shadow">
          <User className="w-12 h-12 text-primary mb-4" />
          <h2 className="text-xl font-bold text-gray-800 mb-2">Profile</h2>
          <p className="text-gray-600">Manage your personal information</p>
        </Link>

        {/* Orders */}
        <Link href="/account/orders" className="bg-white rounded-lg p-6 hover:shadow-lg transition-shadow">
          <Package className="w-12 h-12 text-primary mb-4" />
          <h2 className="text-xl font-bold text-gray-800 mb-2">Orders</h2>
          <p className="text-gray-600">Track and view your orders</p>
        </Link>

        {/* Wishlist */}
        <Link href="/wishlist" className="bg-white rounded-lg p-6 hover:shadow-lg transition-shadow">
          <Heart className="w-12 h-12 text-primary mb-4" />
          <h2 className="text-xl font-bold text-gray-800 mb-2">Wishlist</h2>
          <p className="text-gray-600">View your saved items</p>
        </Link>

        {/* Addresses */}
        <Link href="/account/addresses" className="bg-white rounded-lg p-6 hover:shadow-lg transition-shadow">
          <MapPin className="w-12 h-12 text-primary mb-4" />
          <h2 className="text-xl font-bold text-gray-800 mb-2">Addresses</h2>
          <p className="text-gray-600">Manage delivery addresses</p>
        </Link>

        {/* Payment Methods */}
        <Link href="/account/payment" className="bg-white rounded-lg p-6 hover:shadow-lg transition-shadow">
          <CreditCard className="w-12 h-12 text-primary mb-4" />
          <h2 className="text-xl font-bold text-gray-800 mb-2">Payment Methods</h2>
          <p className="text-gray-600">Manage payment options</p>
        </Link>

        {/* Settings */}
        <Link href="/account/settings" className="bg-white rounded-lg p-6 hover:shadow-lg transition-shadow">
          <Settings className="w-12 h-12 text-primary mb-4" />
          <h2 className="text-xl font-bold text-gray-800 mb-2">Settings</h2>
          <p className="text-gray-600">Update account preferences</p>
        </Link>
      </div>
    </div>
  );
}

