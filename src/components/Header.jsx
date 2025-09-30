import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { href: '#how', text: 'איך זה עובד' },
    { href: '#features', text: 'שירותים' },
    { href: '#logos', text: 'לקוחות' },
    { href: '#portfolio', text: 'תיק עבודות' },
    { href: '#price', text: 'מחירים' },
    { href: '#faq', text: 'שאלות נפוצות' },
    { href: '#contact', text: 'יצירת קשר' }
  ];

  return (
    <header id="top" className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="text-xl lg:text-2xl font-800 gradient-text">
              SiteGuru
            </div>
            <div className="hidden sm:block px-2 py-1 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full text-xs font-600 text-purple-700">
              מומחים בלינקדאין
            </div>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-8">
            {menuItems.map((item, index) => (
              <a 
                key={index}
                href={item.href}
                className="text-gray-700 hover:text-purple-600 transition-colors font-500 text-sm"
              >
                {item.text}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <a 
              href="#contact"
              className="inline-flex items-center px-6 py-3 gradient-bg text-white rounded-full font-600 text-sm hover:opacity-90 transition-opacity shadow-lg"
            >
              דברו איתי
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden glass-effect border-t border-gray-100">
          <div className="container mx-auto px-4 py-4">
            <nav className="flex flex-col gap-4">
              {menuItems.map((item, index) => (
                <a 
                  key={index}
                  href={item.href}
                  className="text-gray-700 hover:text-purple-600 transition-colors font-500 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.text}
                </a>
              ))}
              <a 
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 gradient-bg text-white rounded-full font-600 text-sm hover:opacity-90 transition-opacity shadow-lg mt-4"
                onClick={() => setIsMenuOpen(false)}
              >
                דברו איתי
              </a>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}