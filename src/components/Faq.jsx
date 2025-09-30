import React from 'react';

export default function Faq() {
  const faqs = [
    {
      question: 'כמה זמן לוקח לראות תוצאות?',
      answer: 'בדרך כלל לקוחותינו מתחילים לראות עלייה בפניות ובחיבורים כבר תוך 4-6 שבועות מתחילת העבודה. התוצאות המשמעותיות מגיעות לאחר 2-3 חודשים של עבודה עקבית.'
    },
    {
      question: 'האם אתם עובדים עם כל סוגי העסקים?',
      answer: 'אנחנו מתמחים בעסקים B2B ויזמים שרוצים לפתח נוכחות מקצועית בלינקדאין. אנחנו עובדים עם עורכי דין, יועצים, מנהלי חברות, נדל"ן ועוד תחומים עסקיים.'
    },
    {
      question: 'מה כלול בשירות הניהול?',
      answer: 'השירות כולל מיתוג הפרופיל, יצירת תכנים איכותיים, ניהול פוסטים, מענה לתגובות, בניית רשת חיבורים, ניתוח ביצועים ודיווח שוטף על התקדמות.'
    },
    {
      question: 'האם אני יכול לבטל את השירות בכל זמן?',
      answer: 'כן, אין מחויבות לתקופה ארוכה. אתם יכולים לבטל את השירות בכל זמן עם הודעה מוקדמת של 30 יום. אנחנו בטוחים באיכות השירות ולכן לא "נועלים" לקוחות.'
    },
    {
      question: 'איך אתם מודדים הצלחה?',
      answer: 'אנחנו מודדים הצלחה על פי מספר הפניות האיכותיות, עלייה במספר החיבורים, אנגייג\'מנט בפוסטים, הגדלת החשיפה ובעיקר - תרגום הפעילות לתוצאות עסקיות מדידות.'
    },
    {
      question: 'האם אתם מספקים הדרכה אישית?',
      answer: 'כן, אנחנו מספקים הדרכה אישית כחלק מהשירות. תלמדו איך לנהל בעצמכם שיחות עם לקוחות פוטנציאליים, איך לזהות הזדמנויות ואיך למקסם את הפוטנציאל של הפרופיל.'
    }
  ];

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-800 text-gray-900 mb-4">
            שאלות נפוצות
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            מצאו תשובות לשאלות הנפוצות ביותר על השירותים שלנו
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-gray-50 rounded-2xl overflow-hidden hover:bg-gray-100 transition-colors"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <details className="group">
                <summary className="flex items-center justify-between cursor-pointer p-6 text-right [&::-webkit-details-marker]:hidden">
                  <span className="text-lg font-700 text-gray-900 flex-1">
                    {faq.question}
                  </span>
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center ml-4 group-open:rotate-45 transition-transform duration-300">
                    <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                </summary>
                <div className="px-6 pb-6">
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </details>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}