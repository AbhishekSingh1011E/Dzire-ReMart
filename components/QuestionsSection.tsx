'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function QuestionsSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const questions = [
    {
      question: 'We use unique, custom-built tools to give us the edge',
      answer:
        'Our custom-built tools and frameworks allow us to deliver exceptional results faster and more efficiently than traditional methods.',
    },
    {
      question: 'Which payments systems',
      answer:
        'You can use Paypal, Stripe, Skrill, Payoneer and many other payment systems. We support all major payment gateways to make transactions easy for you.',
    },
    {
      question: 'How to track my order?',
      answer:
        'Once your order is shipped, you will receive an email with a tracking number. You can use this to track your package in real-time.',
    },
    {
      question: 'What is your return policy?',
      answer:
        'We offer a 30-day return policy on most items. Products must be unused and in their original packaging to qualify for a return.',
    },
  ];

  return (
    <div className="py-12 bg-white border-t border-gray-200">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">QUESTIONS</h2>

          <div className="space-y-4">
            {questions.map((item, index) => (
              <div key={index} className="border-b border-gray-200">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between py-4 text-left hover:text-[#6C5DD3] transition-colors"
                >
                  <span className="font-semibold text-gray-800">{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 transition-transform ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openIndex === index && (
                  <div className="pb-4 text-gray-600 leading-relaxed">{item.answer}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

