'use client';

import { ChevronLeft, ChevronRight, Smartphone, Zap, Shirt, Home } from 'lucide-react';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const banners = [
  {
    id: 1,
    title: 'Electronics Sale',
    subtitle: 'Latest Gadgets & Tech',
    discount: '50%',
    description: 'Shop smartphones, laptops & accessories',
    bgColor: 'from-blue-500 via-purple-500 to-pink-500',
    icon: Smartphone,
    link: '/products?category=Electronics',
    accentColor: 'text-yellow-300',
  },
  {
    id: 2,
    title: 'Fashion Fiesta',
    subtitle: 'Trendy Styles for Everyone',
    discount: '40%',
    description: 'Refresh your wardrobe with latest fashion',
    bgColor: 'from-pink-500 via-rose-500 to-orange-500',
    icon: Shirt,
    link: '/products?category=Fashion',
    accentColor: 'text-white',
  },
  {
    id: 3,
    title: 'Home Essentials',
    subtitle: 'Transform Your Living Space',
    discount: '35%',
    description: 'Furniture, decor & home appliances',
    bgColor: 'from-green-500 via-teal-500 to-cyan-500',
    icon: Home,
    link: '/products?category=Home',
    accentColor: 'text-yellow-200',
  },
  {
    id: 4,
    title: 'Mega Sale',
    subtitle: 'Biggest Deals of the Season',
    discount: '60%',
    description: 'Limited time offers on all categories',
    bgColor: 'from-orange-500 via-red-500 to-pink-500',
    icon: Zap,
    link: '/products',
    accentColor: 'text-white',
  },
];

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play functionality
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const currentBanner = banners[currentSlide];
  const Icon = currentBanner.icon;

  return (
    <div className="relative overflow-hidden h-[400px] md:h-[500px]">
      {/* Banner Slides */}
      <div className="relative h-full">
        {banners.map((banner, index) => {
          const BannerIcon = banner.icon;
          return (
            <div
              key={banner.id}
              className={`absolute inset-0 transition-all duration-700 ${
                index === currentSlide
                  ? 'opacity-100 translate-x-0'
                  : index < currentSlide
                  ? 'opacity-0 -translate-x-full'
                  : 'opacity-0 translate-x-full'
              }`}
            >
              <div className={`h-full bg-gradient-to-br ${banner.bgColor}`}>
                <div className="container mx-auto px-4 h-full flex items-center">
                  <div className="grid md:grid-cols-2 gap-8 items-center w-full">
            {/* Left Content */}
                    <div className="text-white z-10 space-y-6">
                      <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-2">
                        {banner.subtitle}
              </div>
                      <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                        {banner.title}
            </h1>
                      <div className="flex items-center gap-3">
                        <span className="text-7xl md:text-8xl font-bold">{banner.discount}</span>
                        <span className={`text-3xl font-bold ${banner.accentColor}`}>OFF</span>
                      </div>
                      <p className="text-lg md:text-xl text-white/90">
                        {banner.description}
                      </p>
                      <Link
                        href={banner.link}
                        className="inline-block bg-white text-gray-800 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
                      >
                        Shop Now
                      </Link>
            </div>

            {/* Right Illustration */}
                    <div className="hidden md:flex items-center justify-center relative">
                      <div className="relative">
                        {/* Main Icon */}
                        <div className="bg-white/20 backdrop-blur-lg rounded-full p-16 relative z-10 animate-pulse">
                          <BannerIcon className="w-32 h-32 text-white" />
                        </div>

                        {/* Decorative Elements */}
                        <div className="absolute -top-8 -right-8 w-24 h-24 bg-white/10 rounded-full animate-bounce"></div>
                        <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-white/10 rounded-full animate-pulse"></div>
                        <div className="absolute top-1/2 -right-12 w-16 h-16 border-4 border-white/30 rounded-lg rotate-45"></div>
                        <div className="absolute bottom-1/4 -left-12 w-20 h-20 border-4 border-white/30 rounded-full"></div>
              </div>
            </div>
            </div>
                </div>

                {/* Decorative Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-10 left-10 w-32 h-32 border-2 border-white rounded-full"></div>
                  <div className="absolute bottom-20 right-20 w-40 h-40 border-2 border-white rounded-lg rotate-45"></div>
                  <div className="absolute top-1/3 right-1/4 w-24 h-24 border-2 border-white rounded-full"></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-all hover:scale-110 z-20"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 text-gray-800" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-all hover:scale-110 z-20"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 text-gray-800" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {banners.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-2 rounded-full transition-all ${
              currentSlide === idx ? 'bg-white w-8' : 'bg-white/50 w-2 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
