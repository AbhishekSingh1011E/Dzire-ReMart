import { Laptop, Monitor, Headphones, Gamepad2, Tablet, Glasses, HardDrive, Cable, Keyboard, Smartphone, Printer } from 'lucide-react';
import Link from 'next/link';

export default function FeaturedCategories() {
  const categories = [
    { name: 'Laptop', icon: Laptop, count: 150 },
    { name: 'Computers', icon: Monitor, count: 82 },
    { name: 'Monitors', icon: Monitor, count: 43 },
    { name: 'Gaming', icon: Gamepad2, count: 126 },
    { name: 'Tablets', icon: Tablet, count: 52 },
    { name: 'Cables and adapter', icon: Glasses, count: 149 },
    { name: 'Network hardware', icon: HardDrive, count: 123 },
    { name: 'Headphones', icon: Headphones, count: 86 },
    { name: 'Computer parts', icon: Cable, count: 141 },
    { name: 'Keyboards', icon: Keyboard, count: 139 },
    { name: 'Electronics', icon: Smartphone, count: 186 },
    { name: 'Office equipment', icon: Printer, count: 81 },
  ];

  return (
    <section className="py-8 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Featured Categories</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <Link
              key={index}
              href={`/category/${category.name.toLowerCase().replace(/\s+/g, '-')}`}
              className="flex flex-col items-center p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group"
            >
              <div className="bg-blue-100 p-4 rounded-lg mb-3 group-hover:bg-blue-200 transition-colors">
                <category.icon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-sm font-medium text-gray-800 text-center mb-1">
                {category.name}
              </h3>
              <p className="text-xs text-gray-500">+{category.count}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
