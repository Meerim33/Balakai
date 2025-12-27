
import React from 'react';
import { PROGRAMS } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

const Programs: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <section id="programs" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-bold text-gray-900">{t('programs_title')}</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t('programs_subtitle')}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROGRAMS.map((program) => (
            <div 
              key={program.id}
              className={`p-8 rounded-[2.5rem] border-2 transition-all hover:scale-105 hover:shadow-xl ${program.color}`}
            >
              <div className="text-4xl mb-6">{program.icon}</div>
              <h3 className="text-xl font-bold mb-2">{program.title[language]}</h3>
              <p className="text-blue-600 font-bold text-sm mb-4">{program.age[language]}</p>
              <p className="text-gray-600 leading-relaxed mb-6">
                {program.description[language]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
