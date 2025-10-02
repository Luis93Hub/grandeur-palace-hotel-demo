'use client';

import Link from 'next/link';
import { translations } from '@/lib/translations';

export default function Footer({ lang }) {
  const t = translations[lang];

  const navItems = [
    { href: '/', label: t.nav.home },
    { href: '/rooms', label: t.nav.rooms },
    { href: '/booking', label: t.nav.booking },
    { href: '/services', label: t.nav.services },
    { href: '/contact', label: t.nav.contact }
  ];

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-serif text-amber-400 mb-4">Grandeur Palace</h3>
            <p className="text-gray-400">{t.footer.aboutText}</p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">{t.footer.quickLinks}</h4>
            <div className="space-y-2">
              {navItems.map(item => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block text-gray-400 hover:text-amber-400 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">{t.contact.location}</h4>
            <div className="space-y-3 text-gray-400">
              <p>123 Luxury Boulevard</p>
              <p>Paradise City, PC 12345</p>
              <p>{t.contact.phone}: +1 (555) 123-4567</p>
              <p>{t.contact.emailLabel}: info@grandeurpalace.com</p>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">{t.footer.followUs}</h4>
            <div className="flex space-x-4">
              {['Facebook', 'Instagram', 'Twitter'].map((social, idx) => (
                <a
                  key={idx}
                  href={`https://${social.toLowerCase()}.com`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 hover:bg-amber-500 rounded-full flex items-center justify-center transition-colors text-sm font-bold"
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Grandeur Palace. {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}