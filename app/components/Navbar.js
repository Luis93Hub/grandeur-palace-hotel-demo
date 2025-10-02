'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Globe } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { translations } from '@/lib/translations';

export default function Navbar({ lang, setLang }) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const t = translations[lang].nav;

  const navItems = [
    { href: '/', label: t.home },
    { href: '/rooms', label: t.rooms },
    { href: '/booking', label: t.booking },
    { href: '/gallery', label: t.gallery },
    { href: '/services', label: t.services },
    { href: '/contact', label: t.contact }
  ];

  return (
    <nav className="fixed w-full z-50 bg-gray-900/95 backdrop-blur-sm shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center">
            <h1 className="text-2xl font-serif text-amber-400">Grandeur Palace</h1>
          </Link>
          
          <div className="hidden md:flex space-x-8 items-center">
            {navItems.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className={`${
                  pathname === item.href ? 'text-amber-400' : 'text-white'
                } hover:text-amber-400 transition-colors font-medium`}
              >
                {item.label}
              </Link>
            ))}
            <button
              onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
              className="flex items-center space-x-1 text-white hover:text-amber-400 transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">{lang.toUpperCase()}</span>
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-gray-900 border-t border-gray-800">
          <div className="px-4 py-4 space-y-3">
            {navItems.map(item => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`block ${
                  pathname === item.href ? 'text-amber-400' : 'text-white'
                } hover:text-amber-400 transition-colors py-2`}
              >
                {item.label}
              </Link>
            ))}
            <button
              onClick={() => {
                setLang(lang === 'en' ? 'es' : 'en');
                setIsOpen(false);
              }}
              className="flex items-center space-x-2 text-white hover:text-amber-400 transition-colors py-2"
            >
              <Globe className="w-4 h-4" />
              <span>{lang === 'en' ? 'Español' : 'English'}</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}