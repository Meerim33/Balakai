
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer id="contact" className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <span className="text-3xl">🌈</span>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-pink-400 bg-clip-text text-transparent">
              Balakai
            </span>
          </div>
          <p className="text-gray-400">
            {t('footer_desc')}
          </p>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-6">Explore</h4>
          <ul className="space-y-4 text-gray-400">
            <li><a href="#home" className="hover:text-white transition">{t('nav_home')}</a></li>
            <li><a href="#programs" className="hover:text-white transition">{t('nav_programs')}</a></li>
            <li><a href="#ai-hub" className="hover:text-white transition">{t('nav_ai_hub')}</a></li>
            <li><a href="#location" className="hover:text-white transition">{t('nav_location')}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-6">Resources</h4>
          <ul className="space-y-4 text-gray-400">
            <li><a href="#" className="hover:text-white transition">DCFS Compliance</a></li>
            <li><a href="#" className="hover:text-white transition">Safety Protocol</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-6">{t('contact_us')}</h4>
          <ul className="space-y-4 text-gray-400">
            <li className="flex items-start gap-3">
              <span className="mt-1">📍</span> 
              <span>2100 Atlantic Ave, Hoffman Estates, IL</span>
            </li>
            <li className="flex items-center gap-3">
              <span>📞</span> (847) 555-0100
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
