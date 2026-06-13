import React from 'react';
import { useArtworks } from '../../context/ArtworksContext';

const AdminGeneralTab = () => {
  const { profile, updateSettings } = useArtworks();

  const handleLangToggle = (lang) => {
    const current = profile.settings.supportedLanguages || ['ru'];
    const next = current.includes(lang) 
      ? (current.length > 1 ? current.filter(l => l !== lang) : current)
      : [...current, lang];
    updateSettings({ supportedLanguages: next });
  };

  return (
    <div className="max-w-2xl space-y-10">
      <section>
        <h3 className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-6">Настройки сайта</h3>
        <div className="bg-gray-50 p-8 border border-gray-100 space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="text-[10px] uppercase tracking-widest text-gray-400 block mb-3">Кол-во работ на главной</label>
              <input 
                type="number" 
                value={profile.settings.homeArtworkCount} 
                onChange={e => updateSettings({ homeArtworkCount: Number(e.target.value) })}
                className="w-full border p-3 text-sm bg-white focus:outline-none focus:border-gray-400 transition-colors"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-widest text-gray-400 block mb-3">Единица измерения</label>
              <select 
                value={profile.preferred_unit} 
                onChange={e => updateSettings({ preferred_unit: e.target.value })}
                className="w-full border p-3 text-sm bg-white focus:outline-none focus:border-gray-400 transition-colors"
              >
                <option value="cm">Сантиметры (cm)</option>
                <option value="in">Дюймы (in)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-[10px] uppercase tracking-widest text-gray-400 block mb-3">Язык по умолчанию</label>
            <select 
              value={profile.settings.defaultLanguage} 
              onChange={e => updateSettings({ defaultLanguage: e.target.value })}
              className="w-full border p-3 text-sm bg-white focus:outline-none focus:border-gray-400 transition-colors"
            >
              <option value="ru">Русский (RU)</option>
              <option value="en">English (EN)</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] uppercase tracking-widest text-gray-400 block mb-4">Используемые языки</label>
            <div className="flex gap-4">
              {['ru', 'en'].map(lang => (
                <label key={lang} className="flex items-center gap-3 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    checked={profile.settings.supportedLanguages?.includes(lang)} 
                    onChange={() => handleLangToggle(lang)}
                    className="w-4 h-4 accent-primary"
                  />
                  <span className="text-xs uppercase tracking-widest text-gray-500 group-hover:text-primary transition-colors">{lang === 'ru' ? 'Русский' : 'English'}</span>
                </label>
              ))}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default AdminGeneralTab;