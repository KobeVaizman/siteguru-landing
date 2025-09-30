import React from 'react';
import { ArrowLeft, MessageCircle } from 'lucide-react';

export default function CtaSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="gradient-bg rounded-3xl overflow-hidden shadow-2xl" data-aos="zoom-in">
          <div className="grid lg:grid-cols-2 gap-0 items-center">
            {/* Content */}
            <div className="p-12 lg:p-16 text-white">
              <h2 className="text-3xl sm:text-4xl font-800 mb-6 leading-tight">
                מוכנים להתחיל את המסע לצמיחה עסקית?
              </h2>
              
              <p className="text-lg opacity-90 mb-8 leading-relaxed">
                בואו נבנה ביחד את הנוכחות הדיגיטלית שלכם בלינקדאין ונהפוך אותה לכלי העסקי החזק ביותר שלכם.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="#contact"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 rounded-full font-700 text-lg hover:bg-gray-100 transition-all duration-300 shadow-lg group"
                >
                  בואו נדבר
                  <ArrowLeft className="mr-2 w-5 h-5 group-hover:transform group-hover:translate-x-1 transition-transform" />
                </a>
                
                <a 
                  href="#price"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white rounded-full font-600 text-lg hover:bg-white hover:text-gray-900 transition-all duration-300 group"
                >
                  <MessageCircle className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                  ראו מחירים
                </a>
              </div>
            </div>

            {/* Image */}
            <div className="lg:h-full min-h-80">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Team Success"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}