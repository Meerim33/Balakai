
import React from 'react';
import { TEACHER_HIGHLIGHTS } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

const Teachers: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <section id="teachers" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-pink-100/30 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-100/30 rounded-full blur-3xl -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-bold uppercase tracking-wider shadow-sm">
            {t('teachers_badge')}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">{t('teachers_title')}</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t('teachers_subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEACHER_HIGHLIGHTS.map((highlight) => (
            <div 
              key={highlight.id}
              className={`p-10 rounded-[3.5rem] border-2 border-transparent transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl ${highlight.color} flex flex-col items-center text-center group`}
            >
              <div className="w-20 h-20 bg-white rounded-3xl shadow-md flex items-center justify-center text-4xl mb-8 group-hover:rotate-6 transition-transform">
                {highlight.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 leading-tight">{highlight.title[language]}</h3>
              <p className="text-gray-600 text-base leading-relaxed">
                {highlight.description[language]}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 p-10 md:p-14 rounded-[4rem] bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white relative shadow-2xl overflow-hidden group">
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="space-y-6 max-w-2xl text-center lg:text-left">
              <h3 className="text-3xl md:text-4xl font-bold">{t('teachers_multilingual_title')}</h3>
              <p className="text-blue-100 text-lg leading-relaxed">
                {t('teachers_multilingual_desc')}
              </p>
            </div>
            
            <div className="grid grid-cols-3 gap-6">
              {[
                { flag: "🇺🇸", label: "English" },
                { flag: "🇷🇺", label: "Русский" },
                { flag: "🇪🇸", label: "Español" }
              ].map((lang, idx) => (
                <div key={idx} className="flex flex-col items-center bg-white/10 p-4 rounded-3xl backdrop-blur-sm border border-white/10">
                  <span className="text-4xl mb-2">{lang.flag}</span>
                  <span className="text-sm font-bold">{lang.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Teachers;
