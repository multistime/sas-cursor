import React, { useState, useEffect } from 'react';
import { useArtworks } from '../../context/ArtworksContext';
import SafeIcon from '../../common/SafeIcon';
import * as FiIcons from 'react-icons/fi';

const { FiX, FiPlus, FiTrash2, FiCpu } = FiIcons;

const ArtworkModal = ({ art, onClose, onSave }) => {
  const { profile } = useArtworks();
  const defLang = profile.settings.defaultLanguage || 'ru';
  const supportedLangs = profile.settings.supportedLanguages || ['ru', 'en'];

  const [activeLang, setActiveLang] = useState(defLang);
  const [formData, setFormData] = useState({
    title: { ru: '', en: '' },
    medium: { ru: '', en: '' },
    description: { ru: '', en: '' },
    images: [''],
    width_cm: 0,
    height_cm: 0,
    price: 0,
    is_sold: false,
    visible: true,
    featured: false
  });

  useEffect(() => {
    if (art) {
      setFormData({
        ...art,
        title: { ...art.title },
        medium: { ...art.medium },
        description: { ...art.description },
        images: [...(art.images || [''])]
      });
    }
  }, [art]);

  const handleImageChange = (index, value) => {
    const newImages = [...formData.images];
    newImages[index] = value;
    setFormData({ ...formData, images: newImages });
  };

  const addImageField = () => {
    if (formData.images.length < 5) {
      setFormData({ ...formData, images: [...formData.images, ''] });
    }
  };

  const removeImageField = (index) => {
    const newImages = formData.images.filter((_, i) => i !== index);
    setFormData({ ...formData, images: newImages.length ? newImages : [''] });
  };

  const handleAIFill = () => {
    setFormData({
      ...formData,
      title: { ...formData.title, [activeLang]: formData.title[defLang] },
      medium: { ...formData.medium, [activeLang]: formData.medium[defLang] },
      description: { ...formData.description, [activeLang]: `[AI Translation] ${formData.description[defLang]}` }
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="bg-white w-full max-w-4xl max-h-full overflow-y-auto relative z-10 shadow-2xl animate-in fade-in zoom-in duration-300">
        
        <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-white z-20">
          <h2 className="text-xl font-light">{art ? 'Редактировать работу' : 'Новая работа'}</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <SafeIcon icon={FiX} />
          </button>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* ЛЕВАЯ КОЛОНКА: ИЗОБРАЖЕНИЯ И ТТХ */}
            <div className="space-y-8">
              <div>
                <label className="text-[10px] uppercase tracking-widest text-gray-400 block mb-4">Изображения (до 5)</label>
                <div className="space-y-3">
                  {formData.images.map((img, idx) => (
                    <div key={idx} className="flex gap-2">
                      <input 
                        value={img} 
                        onChange={e => handleImageChange(idx, e.target.value)}
                        placeholder={`URL изображения ${idx + 1} ${idx === 0 ? '(Обложка)' : ''}`}
                        className="flex-grow border p-3 text-xs bg-gray-50 focus:bg-white focus:outline-none focus:border-gray-400 transition-all"
                      />
                      {formData.images.length > 1 && (
                        <button onClick={() => removeImageField(idx)} className="p-3 text-red-500 hover:bg-red-50 transition-colors">
                          <SafeIcon icon={FiTrash2} />
                        </button>
                      )}
                    </div>
                  ))}
                  {formData.images.length < 5 && (
                    <button onClick={addImageField} className="w-full border border-dashed py-3 text-[10px] uppercase tracking-widest text-gray-400 hover:text-primary hover:border-primary transition-all">
                      + Добавить фото
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-gray-400 block mb-2">Ширина (см)</label>
                  <input type="number" value={formData.width_cm} onChange={e => setFormData({...formData, width_cm: Number(e.target.value)})} className="w-full border p-3 text-sm focus:outline-none focus:border-gray-400" />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-gray-400 block mb-2">Высота (см)</label>
                  <input type="number" value={formData.height_cm} onChange={e => setFormData({...formData, height_cm: Number(e.target.value)})} className="w-full border p-3 text-sm focus:outline-none focus:border-gray-400" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-gray-400 block mb-2">Цена (€)</label>
                  <input type="number" value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} className="w-full border p-3 text-sm focus:outline-none focus:border-gray-400" />
                </div>
                <div className="flex items-center gap-4 pt-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={formData.is_sold} onChange={e => setFormData({...formData, is_sold: e.target.checked})} />
                    <span className="text-[10px] uppercase tracking-widest text-gray-400">Продано</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={formData.featured} onChange={e => setFormData({...formData, featured: e.target.checked})} />
                    <span className="text-[10px] uppercase tracking-widest text-gray-400">Избранное</span>
                  </label>
                </div>
              </div>
            </div>

            {/* ПРАВАЯ КОЛОНКА: ЛОКАЛИЗАЦИЯ */}
            <div className="space-y-6">
              <div className="flex gap-1 border-b pb-2">
                {supportedLangs.map(l => (
                  <button
                    key={l}
                    onClick={() => setActiveLang(l)}
                    className={`px-4 py-2 text-[10px] uppercase tracking-widest font-medium transition-all ${activeLang === l ? 'text-primary border-b-2 border-primary' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    {l} {l === defLang && '*'}
                  </button>
                ))}
              </div>

              <div className="space-y-5">
                {activeLang !== defLang && (
                  <button 
                    onClick={handleAIFill} 
                    className="w-full flex items-center justify-center gap-2 bg-black text-white py-2.5 text-[10px] uppercase tracking-widest hover:bg-gray-800 transition-colors"
                  >
                    <SafeIcon icon={FiCpu} /> Автозаполнение из {defLang.toUpperCase()}
                  </button>
                )}

                <div>
                  <label className="text-[10px] uppercase tracking-widest text-gray-400 block mb-2">Название ({activeLang.toUpperCase()})</label>
                  <input 
                    value={formData.title[activeLang] || ''} 
                    onChange={e => setFormData({ ...formData, title: { ...formData.title, [activeLang]: e.target.value } })}
                    className="w-full border p-3 text-sm focus:outline-none focus:border-gray-400" 
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-gray-400 block mb-2">Техника ({activeLang.toUpperCase()})</label>
                  <input 
                    value={formData.medium[activeLang] || ''} 
                    onChange={e => setFormData({ ...formData, medium: { ...formData.medium, [activeLang]: e.target.value } })}
                    className="w-full border p-3 text-sm focus:outline-none focus:border-gray-400" 
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-gray-400 block mb-2">Описание ({activeLang.toUpperCase()})</label>
                  <textarea 
                    rows="6" 
                    value={formData.description[activeLang] || ''} 
                    onChange={e => setFormData({ ...formData, description: { ...formData.description, [activeLang]: e.target.value } })}
                    className="w-full border p-3 text-sm focus:outline-none focus:border-gray-400" 
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 flex justify-end gap-4 border-t pt-8">
            <button onClick={onClose} className="px-8 py-3 text-xs uppercase tracking-widest text-gray-400 hover:text-primary transition-colors">Отмена</button>
            <button 
              onClick={() => onSave(formData)} 
              className="px-10 py-3 bg-primary text-white text-xs uppercase tracking-widest hover:bg-black transition-colors shadow-lg"
            >
              Cохранить
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtworkModal;