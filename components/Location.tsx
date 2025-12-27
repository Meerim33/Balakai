
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Location: React.FC = () => {
  const { t } = useLanguage();
  const address = "2100 Atlantic Ave, Hoffman Estates, IL 60169, United States";
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <section id="location" className="py-24 bg-blue-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[3rem] shadow-xl overflow-hidden flex flex-col md:flex-row border border-blue-100">
          <div className="md:w-1/2 p-12 flex flex-col justify-center space-y-6">
            <h2 className="text-4xl font-bold text-gray-900">{t('location_title')}</h2>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-pink-100 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0">📍</div>
                <div>
                  <h4 className="font-bold text-gray-900">Address</h4>
                  <p className="text-gray-600">{address}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0">⏰</div>
                <div>
                  <h4 className="font-bold text-gray-900">{t('location_hours')}</h4>
                  <p className="text-gray-600">Mon - Fri: 6:30 AM - 6:30 PM</p>
                </div>
              </div>
            </div>

            <a 
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition shadow-lg shadow-blue-200 w-fit"
            >
              Get Directions
            </a>
          </div>

          <div className="md:w-1/2 h-80 md:h-auto relative bg-gray-200">
            <img 
              src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800&h=1000" 
              alt="Daycare Facility Exterior" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
