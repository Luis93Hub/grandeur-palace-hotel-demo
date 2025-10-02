'use client';

import { useState } from 'react';
import { services } from '@/lib/data';
import { translations } from '@/lib/translations';

export default function ServicesPage() {
  const [lang, setLang] = useState('en');
  const t = translations[lang].services;

  return (
    <div className="pt-32 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif text-gray-900 mb-4">{t.title}</h1>
          <p className="text-xl text-gray-600">{t.subtitle}</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-shadow group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title[lang]}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-serif text-gray-900 mb-3">{service.title[lang]}</h3>
                <p className="text-gray-600">{service.description[lang]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}