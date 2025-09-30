import React from 'react';
import { User, FileText, Video, Settings } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: User,
      title: 'מיתוג פרופיל מקצועי',
      description: 'עיצוב פרופיל לינקדאין שמבליט את הייחודיות שלכם ומושך את הלקוחות הנכונים',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: FileText,
      title: 'אסטרטגיית תוכן',
      description: 'תוכנית תוכן מותאמת אישית שמעמידה אותכם כמומחים בתחום ויוצרת אנגייג\'מנט',
      color: 'from-pink-500 to-pink-600'
    },
    {
      icon: Video,
      title: 'הפקת סרטונים',
      description: 'סרטונים מקצועיים שמספרים את הסיפור שלכם ויוצרים חיבור עם הקהל המטרה',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Settings,
      title: 'ניהול מקיף',
      description: 'ניהול מלא של הפרופיל, תגובות לתגובות והובלת שיחות עם לקוחות פוטנציאליים',
      color: 'from-indigo-500 to-indigo-600'
    }
  ];

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-800 text-gray-900 mb-4">
            מה תכל'ס אתם מקבלים
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            פתרון מקיף שהופך את הלינקדאין שלכם למכונת פניות עסקיות
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-xl font-700 text-gray-900 mb-4 group-hover:text-purple-600 transition-colors">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}