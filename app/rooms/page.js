'use client';

import { useState } from 'react';
import { rooms } from '@/lib/data';
import { translations } from '@/lib/translations';
import RoomCard from '../components/RoomCard';

export default function RoomsPage() {
  const [lang, setLang] = useState('en');
  const t = translations[lang];

  return (
    <div className="pt-32 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif text-gray-900 mb-4">{t.rooms.title}</h1>
          <p className="text-xl text-gray-600">{t.rooms.subtitle}</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {rooms.map(room => (
            <RoomCard key={room.id} room={room} lang={lang} />
          ))}
        </div>
      </div>
    </div>
  );
}