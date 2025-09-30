import React from 'react';
import { Search, Target, Rocket } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      icon: Search,
      title: 'ניתוח ואבחון',
      description: 'אנחנו בוחנים את הפרופיל הנוכחי שלכם, מזהים הזדמנויות ובונים אסטרטגיה מותאמת'
    },
    {
      number: '02',
      icon: Target,
      title: 'מיתוג ותכנים',
      description: 'יוצרים פרופיל מקצועי ותכנים איכותיים שמדברים ישירות לקהל היעד שלכם'
    },
    {
      number: '03',
      icon: Rocket,
      title: 'ביצוע וצמיחה',
      description: 'מפעילים את האסטרטגיה, מנהלים את הפרופיל ומביאים לכם תוצאות מדידות'
    }
  ];

  return (
    <section id="how" className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-800 text-gray-900 mb-4">
            איך זה עובד
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            תהליך פשוט ויעיל שמביא אתכם לתוצאות בזמן קצר
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="text-center relative"
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              {/* Connection Line */}
              {index < 2 && (
                <div className="hidden lg:block absolute top-12 left-1/2 w-full h-px bg-gradient-to-r from-purple-300 to-blue-300 transform translate-x-1/2"></div>
              )}
              
              <div className="relative z-10 bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="text-6xl font-800 gradient-text mb-6">
                  {step.number}
                </div>
                
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-700 text-gray-900 mb-4">
                  {step.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}