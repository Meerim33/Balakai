
import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Language } from '../types';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const phoneNumber = "(847) 555-0100";

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'en', label: 'EN', flag: '🇺🇸' },
    { code: 'ru', label: 'RU', flag: '🇷🇺' },
    { code: 'es', label: 'ES', flag: '🇪🇸' }
  ];

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-blue-600 text-white py-2 text-sm font-medium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <a href={`tel:${phoneNumber.replace(/\D/g, '')}`} className="flex items-center gap-2 hover:text-blue-200 transition">
              <span>📞</span> {phoneNumber}
            </a>
            <span className="hidden sm:inline opacity-50">|</span>
            <div className="flex items-center gap-4">
              {languages.map((lang) => (
                <button 
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`flex items-center gap-1 hover:text-blue-200 transition ${language === lang.code ? 'font-bold underline underline-offset-4' : 'opacity-70'}`}
                >
                  <span>{lang.flag}</span> {lang.label}
                </button>
              ))}
            </div>
          </div>
          <div className="hidden sm:flex gap-4">
            <a href="#location" className="hover:text-blue-200 transition">📍 Hoffman Estates, IL</a>
          </div>
        </div>
      </div>

      <nav className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🌈</span>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-pink-500 bg-clip-text text-transparent">
                Balakai
              </span>
            </div>
            
            <div className="hidden md:flex space-x-8 items-center">
              <a href="#home" className="text-gray-600 hover:text-blue-500 font-medium transition">{t('nav_home')}</a>
              <a href="#programs" className="text-gray-600 hover:text-blue-500 font-medium transition">{t('nav_programs')}</a>
              <a href="#teachers" className="text-gray-600 hover:text-blue-500 font-medium transition">{t('nav_teachers')}</a>
              <a href="#ai-hub" className="text-gray-600 hover:text-blue-500 font-medium transition">{t('nav_ai_hub')}</a>
              <a href="#location" className="text-gray-600 hover:text-blue-500 font-medium transition">{t('nav_location')}</a>
              <a href="#contact" className="bg-blue-600 text-white px-5 py-2 rounded-full font-medium hover:bg-blue-700 transition">{t('nav_contact')}</a>
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 p-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden bg-white border-t p-4 flex flex-col space-y-4 animate-in slide-in-from-top duration-300">
            <a href="#home" onClick={() => setIsOpen(false)} className="text-gray-600 font-medium">{t('nav_home')}</a>
            <a href="#programs" onClick={() => setIsOpen(false)} className="text-gray-600 font-medium">{t('nav_programs')}</a>
            <a href="#teachers" onClick={() => setIsOpen(false)} className="text-gray-600 font-medium">{t('nav_teachers')}</a>
            <a href="#ai-hub" onClick={() => setIsOpen(false)} className="text-gray-600 font-medium">{t('nav_ai_hub')}</a>
            <a href="#location" onClick={() => setIsOpen(false)} className="text-gray-600 font-medium">{t('nav_location')}</a>
            <div className="pt-4 border-t border-gray-100">
              <a href={`tel:${phoneNumber.replace(/\D/g, '')}`} className="flex items-center gap-2 text-blue-600 font-bold mb-4">
                <span>📞</span> {phoneNumber}
              </a>
              <a href="#contact" onClick={() => setIsOpen(false)} className="block bg-blue-600 text-white text-center px-5 py-3 rounded-xl font-bold">
                {t('nav_contact')}
              </a>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
