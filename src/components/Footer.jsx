import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="text-2xl font-800 gradient-text">
              SiteGuru
            </div>
            <div className="text-gray-400">
              © {currentYear} כל הזכויות שמורות
            </div>
          </div>
          
          <a 
            href="#top"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full transition-all duration-300 group"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
            חזרה למעלה
          </a>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-400">
          <p>מומחים בבניית נוכחות דיגיטלית מקצועית בלינקדאין</p>
        </div>
      </div>
    </footer>
  );
}