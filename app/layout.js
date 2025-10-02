'use client';

import { useState } from "react";
import { Inter } from 'next/font/google';
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const inter = Inter({ subsets:['latin']});


export default function RootLayout({ children }) {
  const [lang, setLang] = useState('en');
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <title>Grandeur Palace - Luxury 5-Star Hotel</title>
        <meta name="description" content="Experience unparalleled luxury at Grandeur Palace, where elegance meets exceptional service." />
      </head>
      <body className={inter.className}>
        <Navbar lang={lang} setLang={setLang} />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
