import React, { useState } from 'react';
import { useArtworks } from '../../context/ArtworksContext';
import { useLanguage } from '../../i18n/LanguageContext';
import SafeIcon from '../../common/SafeIcon';
import * as FiIcons from 'react-icons/fi';

const { FiCpu, FiTrash2, FiPlus } = FiIcons;

const AdminProfileTab = () => {
  const { profile, updateProfile, updateSettings, exhibitions, addExhibition, updateExhibition, deleteExhibition } = useArtworks();
  const { t } = useLanguage();

  const defLang = profile.settings.defaultLanguage || 'ru';
  const supportedLangs = profile.settings.supportedLanguages || ['ru', 'en'];

  const [activeBioLang, setActiveBioLang] = useState(defLang);
  const [activeExhLang, setActiveExhLang] = useState(defLang);

  const handleAIFillBio = () => {
    alert(`AI Autofill: Поля будут заполнены переводом с языка ${defLang.toUpperCase()}.`);
    // Имитация перевода
    const updates = {
      full_name: { ...profile.full_name, [activeBioLang]: profile.full_name[defLang] },
      bio: { ...profile.bio, [activeBioLang]: `[AI Translation] ${profile.bio[defLang]}` },
      quote: { ...profile.quote, [activeBioLang]: profile.quote[defLang] }
    };
    updateProfile(updates);
  };

  const handleAIFillExh = () => {
    alert(`AI Autofill: Все выставки будут переведены на ${activeExhLang.toUpperCase()}.`);
    exhibitions.forEach(exh => {
      updateExhibition(exh.id, {
        title: { ...exh.title, [activeExhLang]: exh.title[defLang] },
        location: { ...exh.location, [activeExhLang]: exh.location[defLang] }
      });
    });
  };

  const handleExhChange = (id, field, value, isLangSpecific = false) => {
    const exh = exhibitions.find(e => e.id === id);
    if (!exh) return;

    if (isLangSpecific) {
      updateExhibition(id, { [field]: { ...exh[field], [activeExhLang]: value } });
    } else {
      updateExhibition(id, { [field]: value });
    }
  };

  const LangTabs = ({ active, setActive }) => (
    <div className="flex gap-1 overflow-x-auto pb-1">
      {supportedLangs.map(l => (
        <button
          key={l}
          onClick={() => setActive(l)}
          className={`px-4 py-1.5 text-[11px] uppercase tracking-widest font-medium transition-colors border whitespace-nowrap ${
            active === l
              ? 'bg-primary text-white border-primary'
              : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'
          }`}
        >
          {l} {l === defLang && '*'}
        </button>
      ))}
    </div>
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
      
      {/* ЛЕВАЯ КОЛОНКА: ДАННЫЕ ХУДОЖНИКА */}
      <div className="space-y-6">
        <div className="flex justify-between items-center border-b pb-4">
          <h2 className="text-lg font-light">Профиль</h2>
          <LangTabs active={activeBioLang} setActive={setActiveBioLang} />
        </div>
        
        <div className="bg-gray-50 p-6 border border-gray-100 relative shadow-sm space-y-6">
          {activeBioLang !== defLang && (
            <button 
              onClick={handleAIFillBio} 
              className="w-full flex items-center justify-center gap-2 bg-black text-white py-3 text-xs uppercase tracking-widest hover:bg-gray-800 transition-colors shadow-sm"
            >
              <SafeIcon icon={FiCpu} /> Заполнить из основного ({defLang.toUpperCase()})
            </button>
          )}

          <div className="space-y-5">
            <div>
              <label className="text-xs uppercase tracking-widest text-gray-400 block mb-2">{t('artist_name')} ({activeBioLang.toUpperCase()})</label>
              <input 
                value={profile.full_name[activeBioLang] || ''} 
                onChange={e => updateProfile({ full_name: { ...profile.full_name, [activeBioLang]: e.target.value } })}
                className="w-full border p-3 text-sm bg-white focus:outline-none focus:border-gray-400 transition-colors" 
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-gray-400 block mb-2">{t('artist_bio')} ({activeBioLang.toUpperCase()})</label>
              <textarea 
                rows="8" 
                value={profile.bio[activeBioLang] || ''} 
                onChange={e => updateProfile({ bio: { ...profile.bio, [activeBioLang]: e.target.value } })}
                className="w-full border p-3 text-sm bg-white focus:outline-none focus:border-gray-400 transition-colors" 
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-gray-400 block mb-2">{t('artist_quote')} ({activeBioLang.toUpperCase()})</label>
              <textarea 
                rows="3"
                value={profile.quote[activeBioLang] || ''} 
                onChange={e => updateProfile({ quote: { ...profile.quote, [activeBioLang]: e.target.value } })}
                className="w-full border p-3 text-sm bg-white focus:outline-none focus:border-gray-400 transition-colors" 
              />
            </div>
          </div>
        </div>
      </div>

      {/* ПРАВАЯ КОЛОНКА: ВЫСТАВКИ */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b pb-4 gap-4">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-light">Выставки</h2>
            <label className="flex items-center gap-2 cursor-pointer mt-1">
              <input type="checkbox" checked={profile.settings.show_exhibitions} onChange={e => updateSettings({ show_exhibitions: e.target.checked })} />
              <span className="text-[10px] text-gray-400 uppercase tracking-widest">ВКЛ</span>
            </label>
          </div>
          <LangTabs active={activeExhLang} setActive={setActiveExhLang} />
        </div>
        
        <div className="space-y-4">
          {activeExhLang !== defLang && (
            <button 
              onClick={handleAIFillExh} 
              className="w-full flex items-center justify-center gap-2 bg-gray-200 text-black py-3 text-xs uppercase tracking-widest hover:bg-gray-300 transition-colors shadow-sm"
            >
              <SafeIcon icon={FiCpu} /> Перевести все ({activeExhLang.toUpperCase()})
            </button>
          )}

          <button 
            onClick={() => addExhibition({ year: new Date().getFullYear(), title: { ru: '', en: '' }, location: { ru: '', en: '' }, event_type: 'solo' })}
            className="w-full border border-dashed border-gray-300 bg-gray-50 py-4 text-xs uppercase tracking-widest text-gray-500 hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2"
          >
            <SafeIcon icon={FiPlus} /> Добавить запись
          </button>
          
          <div className="max-h-[700px] overflow-y-auto space-y-3 pr-2 pb-10 custom-scrollbar">
            {exhibitions.map(exh => (
              <div key={exh.id} className="bg-white p-4 border border-gray-200 shadow-sm flex items-start gap-4 hover:border-gray-300 transition-colors">
                <div className="flex-grow grid grid-cols-1 md:grid-cols-4 gap-3">
                  <input 
                    type="number" 
                    value={exh.year} 
                    onChange={e => handleExhChange(exh.id, 'year', Number(e.target.value))}
                    className="border p-2 text-xs w-full bg-gray-50 focus:bg-white focus:outline-none focus:border-gray-400" 
                    placeholder="Год"
                  />
                  <select 
                    value={exh.event_type} 
                    onChange={e => handleExhChange(exh.id, 'event_type', e.target.value)}
                    className="border p-2 text-xs w-full md:col-span-3 bg-gray-50 focus:bg-white focus:outline-none focus:border-gray-400"
                  >
                    <option value="solo">Персональная</option>
                    <option value="group">Групповая</option>
                    <option value="award">Награда</option>
                    <option value="publication">Публикация</option>
                  </select>
                  <input 
                    value={exh.title[activeExhLang] || ''} 
                    onChange={e => handleExhChange(exh.id, 'title', e.target.value, true)}
                    className="border p-2 text-xs w-full md:col-span-4 bg-gray-50 focus:bg-white focus:outline-none focus:border-gray-400 font-medium" 
                    placeholder={`Название (${activeExhLang.toUpperCase()})`} 
                  />
                  <input 
                    value={exh.location[activeExhLang] || ''} 
                    onChange={e => handleExhChange(exh.id, 'location', e.target.value, true)}
                    className="border p-2 text-xs w-full md:col-span-4 bg-gray-50 focus:bg-white focus:outline-none focus:border-gray-400 italic" 
                    placeholder={`Место (${activeExhLang.toUpperCase()})`} 
                  />
                </div>
                <button 
                  onClick={() => deleteExhibition(exh.id)} 
                  className="text-gray-300 p-2 hover:text-red-500 hover:bg-red-50 rounded transition-colors mt-1"
                >
                  <SafeIcon icon={FiTrash2} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProfileTab;