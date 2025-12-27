
import React from 'react';
import { TESTIMONIALS } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

const Testimonials: React.FC = () => {
  const { language } = useLanguage();

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-16">Loved by Families</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-gray-50 p-10 rounded-[2.5rem] relative">
              <span className="absolute top-10 right-10 text-6xl text-blue-200/50 font-serif">"</span>
              <p className="text-xl text-gray-700 italic mb-8 relative z-10 leading-relaxed">
                {t.content[language]}
              </p>
              <div className="flex items-center gap-4">
                <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full border-2 border-blue-400 p-0.5" />
                <div>
                  <h4 className="font-bold text-gray-900">{t.name}</h4>
                  <p className="text-gray-500 text-sm">{t.role[language]}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
