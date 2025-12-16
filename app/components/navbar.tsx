'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface NavItem {
  name: string;
  path: string;
}

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const { language, toggleLanguage } = useLanguage();
  const pathname = usePathname();

  const navItems: NavItem[] = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string): boolean => pathname === path;

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">D</span>
            </div>
            <span className="text-2xl font-bold text-gray-900">
              Bright<span className="text-orange-500">Smile</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-4 lg:space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`text-base font-medium transition-colors duration-200 ${
                  isActive(item.path)
                    ? 'text-orange-500'
                    : 'text-gray-700 hover:text-orange-500'
                }`}
              >
                {item.name}
              </Link>
            ))}
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="flex items-center justify-center border border-orange-500 text-orange-500 bg-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-orange-50 transition-colors duration-200"
              aria-label="Toggle language"
            >
              {language === 'en' ? 'العربية' : 'English'}
            </button>
            <a
              href="tel:+1234567890"
              className="flex items-center space-x-2 bg-orange-500 text-white px-6 py-2.5 rounded-lg hover:bg-orange-600 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              <Phone size={18} />
              <span>Book Now</span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 hover:text-orange-500 transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-200">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block py-3 px-4 text-base font-medium transition-colors duration-200 ${
                  isActive(item.path)
                    ? 'text-orange-500 bg-orange-50'
                    : 'text-gray-700 hover:text-orange-500 hover:bg-gray-50'
                }`}
              >
                {item.name}
              </Link>
            ))}
            {/* Mobile Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="w-full mx-4 mt-2 mb-2 flex items-center justify-center border border-orange-500 text-orange-500 bg-white px-4 py-3 rounded-lg text-sm font-semibold hover:bg-orange-50 transition-colors duration-200"
              aria-label="Toggle language"
            >
              {language === 'en' ? 'العربية' : 'English'}
            </button>
            <a
              href="tel:+1234567890"
              className="flex items-center justify-center space-x-2 mx-4 mt-4 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-all duration-200"
            >
              <Phone size={18} />
              <span>Book Now</span>
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Navbar;