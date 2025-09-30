import React from 'react';
import { ArrowLeft, Play, MessageCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center pt-20 pb-16 bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Right Side - Content */}
          <div className="lg:order-1" data-aos="fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full text-sm font-600 text-purple-700 mb-6">
              <span>LinkedIn for Business</span>
              <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-800 text-gray-900 leading-tight mb-6">
              ממירים נוכחות בלינקדאין
              <span className="gradient-text block">לפניות איכותיות</span>
            </h1>
            
            <p className="text-lg text-gray-600 leading-relaxed mb-8 max-w-lg">
              אנחנו עוזרים לעסקים ויזמים להפוך את הפרופיל שלהם בלינקדאין למגנט לקוחות מתמיד
              ולבנות רשת מקצועית חזקה שמייצרת תוצאות עסקיות מדידות.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 gradient-bg text-white rounded-full font-700 text-lg hover:opacity-90 transition-all duration-300 shadow-xl hover:shadow-2xl group"
              >
                בואו נתחיל
                <ArrowLeft className="mr-2 w-5 h-5 group-hover:transform group-hover:translate-x-1 transition-transform" />
              </a>
              
              <a 
                href="#yt"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-800 rounded-full font-600 text-lg border-2 border-gray-200 hover:border-purple-300 transition-all duration-300 shadow-lg hover:shadow-xl group"
              >
                <Play className="ml-2 w-5 h-5 text-purple-600 group-hover:scale-110 transition-transform" />
                צפו בהמלצות
              </a>
            </div>
          </div>

          {/* Left Side - Image */}
          <div className="lg:order-2" data-aos="zoom-in" data-aos-delay="200">
            <div className="relative">
              <div className="bg-white rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-transform duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="LinkedIn Success Story"
                  className="w-full h-80 object-cover rounded-2xl"
                />
                <div className="absolute -top-4 -right-4 w-16 h-16 gradient-bg rounded-full flex items-center justify-center">
                  <MessageCircle className="w-8 h-8 text-white" />
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -bottom-6 -left-6 bg-purple-600 text-white px-6 py-3 rounded-2xl font-700 shadow-xl">
                +300% יותר פניות
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}