import React from 'react';
import { Check, Star } from 'lucide-react';

export default function Pricing() {
  const plans = [
    {
      name: 'Starter',
      price: '₪2,500',
      period: 'לחודש',
      description: 'מושלם לעסקים קטנים שרוצים להתחיל',
      features: [
        'מיתוג פרופיל בסיסי',
        '4 פוסטים בשבוע',
        'ניהול תגובות',
        'דוח ביצועים חודשי'
      ],
      buttonText: 'התחילו עכשיו',
      popular: false
    },
    {
      name: 'Pro',
      price: '₪4,500',
      period: 'לחודש',
      description: 'הבחירה הפופולרית לעסקים מתפתחים',
      features: [
        'מיתוג פרופיל מקצועי',
        '7 פוסטים בשבוע',
        'ניהול תגובות וחיבורים',
        'סרטון אחד בחודש',
        'דוח ביצועים שבועי',
        'ייעוץ אסטרטגי'
      ],
      buttonText: 'בחרו ב-Pro',
      popular: true
    },
    {
      name: 'Scale',
      price: '₪7,500',
      period: 'לחודש',
      description: 'לעסקים גדולים עם צרכים מתקדמים',
      features: [
        'מיתוג פרופיל מתקדם',
        'תוכן יומי',
        'ניהול מלא של הפרופיל',
        '2 סרטונים בחודש',
        'קמפיינים ממוקדים',
        'דוח ביצועים יומי',
        'ייעוץ אסטרטגי פרמיום'
      ],
      buttonText: 'תתקשרו אלינו',
      popular: false
    }
  ];

  return (
    <section id="price" className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-800 text-gray-900 mb-4">
            חבילות מומלצות
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            בחרו את החבילה המתאימה לצרכים שלכם ותתחילו לראות תוצאות
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                plan.popular ? 'ring-4 ring-purple-200 scale-105' : ''
              }`}
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="gradient-bg text-white px-6 py-2 rounded-full text-sm font-600 flex items-center gap-2">
                    <Star className="w-4 h-4" />
                    הכי פופולרי
                  </div>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-800 text-gray-900 mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-600 mb-4">
                  {plan.description}
                </p>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-800 gradient-text">
                    {plan.price}
                  </span>
                  <span className="text-gray-600 mr-2">
                    {plan.period}
                  </span>
                </div>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-green-600" />
                    </div>
                    <span className="text-gray-700">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              
              <a 
                href="#contact"
                className={`block w-full text-center px-6 py-4 rounded-full font-700 text-lg transition-all duration-300 ${
                  plan.popular 
                    ? 'gradient-bg text-white hover:opacity-90 shadow-xl' 
                    : 'border-2 border-gray-200 text-gray-800 hover:border-purple-300 hover:text-purple-600'
                }`}
              >
                {plan.buttonText}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}