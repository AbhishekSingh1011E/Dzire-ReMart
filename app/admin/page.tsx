'use client';

import { useEffect, useState } from 'react';
import { Package, ShoppingCart, Users, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';
import { formatIndianPrice } from '@/lib/utils';
import Link from 'next/link';

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await fetch('/api/admin/analytics?period=30');
      const data = await response.json();
      
      if (data.success) {
        setAnalytics(data.data);
      }
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const stats = [
    {
      title: 'Total Revenue',
      value: formatIndianPrice(analytics?.orders?.totalRevenue || 0),
      icon: TrendingUp,
      color: 'bg-green-500',
      change: '+12.5%',
    },
    {
      title: 'Total Orders',
      value: analytics?.orders?.totalOrders || 0,
      icon: ShoppingCart,
      color: 'bg-blue-500',
      change: '+8.2%',
    },
    {
      title: 'Total Products',
      value: analytics?.products?.totalProducts || 0,
      icon: Package,
      color: 'bg-purple-500',
      inStock: analytics?.products?.inStock || 0,
    },
    {
      title: 'Total Users',
      value: analytics?.users?.totalUsers || 0,
      icon: Users,
      color: 'bg-orange-500',
      newUsers: analytics?.users?.newUsers || 0,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage your e-commerce platform</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                {stat.change && (
                  <span className="text-sm text-green-600 font-medium">{stat.change}</span>
                )}
              </div>
              <h3 className="text-gray-600 text-sm mb-1">{stat.title}</h3>
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              {stat.inStock !== undefined && (
                <p className="text-xs text-gray-500 mt-1">
                  {stat.inStock} in stock
                </p>
              )}
              {stat.newUsers !== undefined && (
                <p className="text-xs text-gray-500 mt-1">
                  +{stat.newUsers} new this month
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Order Status Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Order Status</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-yellow-600" />
                  <span className="text-gray-700">Pending</span>
                </div>
                <span className="font-bold text-gray-800">{analytics?.orders?.pending || 0}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Package className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">Processing</span>
                </div>
                <span className="font-bold text-gray-800">{analytics?.orders?.processing || 0}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-purple-600" />
                  <span className="text-gray-700">Shipped</span>
                </div>
                <span className="font-bold text-gray-800">{analytics?.orders?.shipped || 0}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Delivered</span>
                </div>
                <span className="font-bold text-gray-800">{analytics?.orders?.delivered || 0}</span>
              </div>
            </div>
          </div>

          {/* Top Products */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Top Selling Products</h2>
            <div className="space-y-3">
              {analytics?.topProducts?.slice(0, 5).map((product: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-gray-800 text-sm">{product.name}</p>
                    <p className="text-xs text-gray-600">Sold: {product.totalSold} units</p>
                  </div>
                  <span className="text-sm font-bold text-primary">
                    {formatIndianPrice(product.revenue)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Category Stats */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Category Performance</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {analytics?.categoryStats?.map((category: any, index: number) => (
              <div key={index} className="p-4 border border-gray-200 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">{category._id}</h3>
                <p className="text-sm text-gray-600 mb-1">Units Sold: {category.totalSold}</p>
                <p className="text-lg font-bold text-primary">{formatIndianPrice(category.revenue)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800">Recent Orders</h2>
            <Link href="/admin/orders" className="text-primary hover:underline text-sm">
              View All
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Order ID</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Customer</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Amount</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
                </tr>
              </thead>
              <tbody>
                {analytics?.recentOrders?.map((order: any) => (
                  <tr key={order._id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-800 font-mono">
                      {order._id.slice(-8)}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-800">
                      {order.shippingAddress?.name || 'N/A'}
                    </td>
                    <td className="py-3 px-4 text-sm font-semibold text-gray-800">
                      {formatIndianPrice(order.totalAmount)}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                        order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                        order.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <Link
            href="/admin/products"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <Package className="w-8 h-8 text-primary mb-3" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Manage Products</h3>
            <p className="text-sm text-gray-600">Add, edit, or remove products</p>
          </Link>
          <Link
            href="/admin/orders"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <ShoppingCart className="w-8 h-8 text-primary mb-3" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Manage Orders</h3>
            <p className="text-sm text-gray-600">View and update order status</p>
          </Link>
          <Link
            href="/admin/users"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <Users className="w-8 h-8 text-primary mb-3" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Manage Users</h3>
            <p className="text-sm text-gray-600">View customer information</p>
          </Link>
        </div>
      </div>
    </div>
  );
}

