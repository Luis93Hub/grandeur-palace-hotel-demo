'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { translations } from '@/lib/translations';

export default function Hero({ lang }) {
  const t = translations[lang].hero;

  return (
    <div className="relative h-screen">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920"
          alt="Luxury Hotel"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/70 via-gray-900/50 to-gray-900/70" />
      </div>
      
      <div className="relative h-full flex items-center justify-center text-center px-4">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-6">
            {t.title}
          </h1>
          <p className="text-xl md:text-2xl text-amber-400 mb-12 font-light">
            {t.subtitle}
          </p>
          <Link
            href="/booking"
            className="inline-block bg-amber-500 hover:bg-amber-600 text-gray-900 px-12 py-4 rounded-full text-lg font-semibold transition-all transform hover:scale-105 shadow-xl"
          >
            {t.cta}
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronRight className="w-8 h-8 text-white rotate-90" />
      </div>
    </div>
  );
}