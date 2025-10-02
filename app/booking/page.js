'use client';

import { useState } from 'react';
import { Calendar, Users } from 'lucide-react';
import { rooms } from '@/lib/data';
import { translations } from '@/lib/translations';

export default function BookingPage() {
  const [lang, setLang] = useState('en');
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    guests: '2',
    roomType: rooms[0].id
  });
  const [submitted, setSubmitted] = useState(false);
  const t = translations[lang].booking;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="pt-32 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-serif text-gray-900 mb-4">{t.title}</h1>
        </div>
        
        <div className="bg-white p-8 rounded-lg shadow-xl">
          {submitted && (
            <div className="bg-green-50 border border-green-200 text-green-800 px-6 py-4 rounded-lg mb-6">
              <p className="font-semibold">{t.success}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  {t.checkIn}
                </label>
                <input
                  type="date"
                  required
                  value={formData.checkIn}
                  onChange={e => setFormData({ ...formData, checkIn: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
              
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  {t.checkOut}
                </label>
                <input
                  type="date"
                  required
                  value={formData.checkOut}
                  onChange={e => setFormData({ ...formData, checkOut: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                <Users className="w-4 h-4 inline mr-2" />
                {t.guests}
              </label>
              <select
                value={formData.guests}
                onChange={e => setFormData({ ...formData, guests: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                {[1, 2, 3, 4, 5, 6].map(num => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? 'Guest' : 'Guests'}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                {t.roomType}
              </label>
              <select
                value={formData.roomType}
                onChange={e => setFormData({ ...formData, roomType: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                {rooms.map(room => (
                  <option key={room.id} value={room.id}>
                    {room.name} - ${room.price} per night
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-600 text-gray-900 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg"
            >
              {t.submit}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}