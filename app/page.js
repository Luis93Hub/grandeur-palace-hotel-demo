'use client';

import { useState } from "react";
import { translations } from "@/lib/translations";
import Hero from "./components/Hero";
import RoomCard from "./components/RoomCard";
import TestimonialCard from "./components/TestimonialCard";
import { rooms, testimonials } from "@/lib/data";
import Link from "next/link";


export default function HomePage() {
  const [lang, setLang] = useState('en');
  const t = translations[lang];

  return (
    <div className="pt-20">
      <Hero lang={lang} />

      {/* Rooms Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-gray-900 mb-4">
              {t.rooms.title}
            </h2>
            <p className="text-xl text-gray-600">{t.rooms.subtitle}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {rooms.slice(0, 2).map(room => (
              <RoomCard key={room.id} room={room} lang={lang} />
            ))}
          </div>
          
          <div className="text-center">
            <Link
              href="/rooms"
              className="inline-block bg-amber-500 hover:bg-amber-600 text-gray-900 px-8 py-3 rounded-full font-semibold transition-colors"
            >
              {t.rooms.viewAll}
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-white mb-4">
              {t.testimonials.title}
            </h2>
            <p className="text-xl text-gray-400">{t.testimonials.subtitle}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <TestimonialCard key={idx} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
