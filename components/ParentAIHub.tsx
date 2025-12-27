
import React, { useState } from 'react';
import { generateActivityIdea } from '../services/geminiService';
import { ActivityIdea } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

const ParentAIHub: React.FC = () => {
  const { language, t } = useLanguage();
  const [ageGroup, setAgeGroup] = useState('Toddlers (18m-3y)');
  const [interest, setInterest] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ActivityIdea | null>(null);

  const handleGenerate = async () => {
    if (!interest) return;
    setLoading(true);
    try {
      const idea = await generateActivityIdea(ageGroup, interest, language);
      setResult(idea);
    } catch (error) {
      console.error("AI Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-hub" className="py-24 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-blue-100">
          <div className="bg-blue-600 p-10 text-center text-white relative">
            <h2 className="text-3xl font-bold mb-2">{t('ai_hub_title')}</h2>
            <p className="text-blue-100">{t('ai_hub_desc')}</p>
          </div>

          <div className="p-10 space-y-8">
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">{t('ai_hub_age_label')}</label>
                <select 
                  value={ageGroup}
                  onChange={(e) => setAgeGroup(e.target.value)}
                  className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-blue-500 outline-none transition"
                >
                  <option>Infants (0-18m)</option>
                  <option>Toddlers (18m-3y)</option>
                  <option>Preschoolers (3-5y)</option>
                  <option>School Age (5-10y)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">{t('ai_hub_interest_label')}</label>
                <input 
                  type="text"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  placeholder="e.g. Space, Painting"
                  className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-blue-500 outline-none transition"
                />
              </div>
            </div>

            <button 
              onClick={handleGenerate}
              disabled={loading || !interest}
              className={`w-full py-4 rounded-2xl text-lg font-bold transition flex items-center justify-center gap-3 ${
                loading ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-pink-500 text-white hover:bg-pink-600 shadow-lg shadow-pink-200'
              }`}
            >
              {loading ? t('ai_hub_loading') : t('ai_hub_btn')}
            </button>

            {result && (
              <div className="mt-8 p-8 bg-blue-50 rounded-[2rem] border-2 border-blue-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-4 mb-4">
                  <h3 className="text-2xl font-bold text-gray-900">{result.title}</h3>
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">{result.description}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ParentAIHub;
