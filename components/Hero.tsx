
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative min-h-[85vh] flex items-center bg-gradient-to-br from-blue-50 via-white to-pink-50 overflow-hidden">
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-blue-200/50 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-pink-200/50 rounded-full blur-3xl opacity-50"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center relative">
        <div className="text-center md:text-left space-y-6">
          <div className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-bold uppercase tracking-wider">
            {t('hero_badge')}
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            {t('hero_title_1')} <span className="text-blue-600 underline decoration-pink-400 decoration-wavy">{t('hero_title_hearts')}</span> {t('hero_title_2')}
          </h1>
          <p className="text-xl text-gray-600 max-w-lg">
            {t('hero_subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl text-lg font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200">
              {t('hero_cta_1')}
            </button>
            <button className="bg-white border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-2xl text-lg font-bold hover:border-blue-400 transition">
              {t('hero_cta_2')}
            </button>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-500 pt-6">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <img key={i} className="w-8 h-8 rounded-full border-2 border-white" src={`https://picsum.photos/seed/${i + 20}/50/50`} alt="Parent" />
              ))}
            </div>
            <p>{t('hero_joined')}</p>
          </div>
        </div>

        <div className="relative">
          <div className="relative rounded-[3rem] overflow-hidden border-[12px] border-white shadow-2xl transition-transform hover:scale-[1.02] duration-500">
            <img 
              src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&q=80&w=1200&h=1200" 
              alt="Happy children playing" 
              className="w-full h-auto object-cover aspect-square"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
