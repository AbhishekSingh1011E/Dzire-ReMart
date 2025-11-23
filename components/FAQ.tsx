'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Which payments systems',
      answer: 'You can use Paypal, Stripe, Skrill, Payoneer and many other payment systems. All transactions are protected by world-class payment gateways with advanced security features.',
    },
    {
      question: 'How to return a product',
      answer: 'You can return any product within 30 days of purchase. Simply contact our customer service and we will guide you through the return process.',
    },
    {
      question: 'Shipping and delivery',
      answer: 'We offer free shipping on orders over $50. Standard delivery takes 3-5 business days, while express delivery takes 1-2 business days.',
    },
  ];

  return (
    <section className="py-8 bg-white border-t border-gray-200">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">QUESTIONS</h2>
        
        <div className="max-w-3xl">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-gray-200 last:border-0">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between py-4 text-left hover:text-primary transition-colors"
              >
                <span className="font-medium text-gray-800">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="pb-4 text-gray-600">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

