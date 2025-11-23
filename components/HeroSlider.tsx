'use client';

import { useState, useEffect } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const slides = [
  {
    title: 'Season Sale',
    discount: '30%',
    subtitle: 'Enjoy the discounts whole season',
    bgColor: 'from-blue-100 to-blue-50',
  },
  {
    title: 'Big Savings',
    discount: '50%',
    subtitle: 'Limited time offers on selected items',
    bgColor: 'from-purple-100 to-purple-50',
  },
  {
    title: 'New Arrivals',
    discount: '25%',
    subtitle: 'Fresh collection just for you',
    bgColor: 'from-pink-100 to-pink-50',
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative bg-gradient-to-r from-blue-100 to-purple-50 overflow-hidden">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="flex items-center justify-between">
          {/* Left Arrow */}
          <button
            onClick={prevSlide}
            className="absolute left-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
          >
            <FiChevronLeft className="text-2xl text-gray-700" />
          </button>

          {/* Content */}
          <div className="flex-1 flex items-center justify-between max-w-6xl mx-auto">
            {/* Text Content */}
            <div className="z-10 max-w-lg">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-2">
                {slides[currentSlide].title}
              </h1>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-7xl md:text-8xl font-bold text-gray-900">
                  {slides[currentSlide].discount}
                </span>
                <span className="text-3xl text-red-500 font-bold">OFF</span>
              </div>
              <p className="text-gray-600 text-lg mb-6">
                {slides[currentSlide].subtitle}
              </p>
              <div className="flex gap-3">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === currentSlide ? 'w-8 bg-gray-800' : 'w-2 bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Illustration */}
            <div className="hidden md:block relative w-1/2">
              <div className="relative">
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-200 rounded-full opacity-50 animate-bounce"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-200 rounded-full opacity-50"></div>
                
                {/* Main Illustration */}
                <div className="relative z-10 flex items-center justify-center">
                  <div className="text-9xl opacity-50">🌸</div>
                  <div className="absolute text-yellow-500 font-bold text-6xl">%</div>
                </div>

                {/* Woman Illustration Placeholder */}
                <div className="absolute right-0 bottom-0">
                  <div className="text-8xl">👩‍💼</div>
                </div>

                {/* Floating Elements */}
                <div className="absolute top-10 right-20 text-3xl animate-pulse">🎁</div>
                <div className="absolute bottom-20 right-32 text-2xl animate-bounce">✨</div>
                <div className="absolute top-20 left-10 text-2xl">📱</div>
              </div>
            </div>
          </div>

          {/* Right Arrow */}
          <button
            onClick={nextSlide}
            className="absolute right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
          >
            <FiChevronRight className="text-2xl text-gray-700" />
          </button>
        </div>
      </div>
    </div>
  );
}

