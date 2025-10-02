'use client';

import Link from 'next/link';
import { Check } from 'lucide-react';
import { translations } from '@/lib/translations';

export default function RoomCard({ room, lang }) {
  const t = translations[lang].rooms;

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-shadow group">
      <div className="relative h-64 overflow-hidden">
        <img
          src={room.image}
          alt={room.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-amber-500 text-gray-900 px-4 py-2 rounded-full font-bold">
          ${room.price} <span className="text-sm font-normal">/ {t.perNight}</span>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-2xl font-serif text-gray-900 mb-2">{room.name}</h3>
        <p className="text-gray-600 mb-4">{room.description}</p>
        <p className="text-sm text-gray-500 mb-4">{room.size}</p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {room.amenities.map((amenity, idx) => (
            <span
              key={idx}
              className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm flex items-center gap-1"
            >
              <Check className="w-3 h-3 text-amber-500" />
              {amenity}
            </span>
          ))}
        </div>
        
        <Link
          href="/booking"
          className="block w-full bg-gray-900 hover:bg-amber-500 text-white hover:text-gray-900 py-3 rounded-lg font-semibold transition-all text-center"
        >
          {t.bookNow}
        </Link>
      </div>
    </div>
  );
}