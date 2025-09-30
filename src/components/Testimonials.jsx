import React from 'react';

export default function Testimonials() {
  const videoIds = [
    '0t4PHSE7cxc',
    'NlEBR3O1-lI', 
    'wNlagjfJYVw',
    'W1c7DQfSkZk',
    'Th-H9NnSBPc',
    'PJDmpYwurzM'
  ];

  return (
    <section id="yt" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-800 text-gray-900 mb-4">
            לקוחות ממליצים (וידאו)
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            שמעו מלקוחותינו המרוצים על התוצאות המדהימות שהשגנו ביחד
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {videoIds.map((videoId, index) => (
            <div 
              key={index}
              className="aspect-video bg-black rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <iframe
                src={`https://www.youtube.com/embed/${videoId}?rel=0&showinfo=0`}
                title={`המלצת לקוח ${index + 1}`}
                className="w-full h-full border-none"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}