import React, { useState } from 'react';
import { useArtworks } from '../../context/ArtworksContext';
import { useLanguage } from '../../i18n/LanguageContext';
import SafeIcon from '../../common/SafeIcon';
import * as FiIcons from 'react-icons/fi';
import ArtworkModal from './ArtworkModal';

const { FiPlus, FiEdit2, FiTrash2, FiEye, FiEyeOff, FiStar } = FiIcons;

const AdminGalleryTab = () => {
  const { artworks, addArtwork, updateArtwork, deleteArtwork } = useArtworks();
  const { lang, t } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingArt, setEditingArt] = useState(null);

  const handleOpenModal = (art = null) => {
    setEditingArt(art);
    setIsModalOpen(true);
  };

  const handleSave = async (data) => {
    if (editingArt) {
      await updateArtwork(editingArt.id, data);
    } else {
      await addArtwork(data);
    }
    setIsModalOpen(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Удалить эту работу?')) {
      await deleteArtwork(id);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-light">Галерея ({artworks.length})</h2>
        <button 
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-primary text-white px-6 py-2.5 text-xs uppercase tracking-widest hover:bg-black transition-colors"
        >
          <SafeIcon icon={FiPlus} /> Добавить работу
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {artworks.map(art => (
          <div key={art.id} className="group bg-white border border-gray-100 hover:border-gray-200 transition-all shadow-sm hover:shadow-md">
            <div className="aspect-[4/3] relative overflow-hidden bg-gray-50">
              {art.images && art.images[0] && (
                <img src={art.images[0]} alt={art.title[lang]} className="w-full h-full object-cover" />
              )}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                <button onClick={() => handleOpenModal(art)} className="p-3 bg-white text-primary hover:bg-primary hover:text-white transition-all rounded-full">
                  <SafeIcon icon={FiEdit2} />
                </button>
                <button onClick={() => handleDelete(art.id)} className="p-3 bg-white text-red-500 hover:bg-red-500 hover:text-white transition-all rounded-full">
                  <SafeIcon icon={FiTrash2} />
                </button>
              </div>
              <div className="absolute top-4 left-4 flex gap-2">
                {!art.visible && (
                  <span className="bg-gray-800/80 text-white text-[9px] px-2 py-1 uppercase tracking-widest backdrop-blur-sm">Скрыто</span>
                )}
                {art.featured && (
                  <span className="bg-white/90 text-primary text-[9px] px-2 py-1 uppercase tracking-widest backdrop-blur-sm flex items-center gap-1">
                    <SafeIcon icon={FiStar} className="text-[10px]" /> Избранное
                  </span>
                )}
                {art.is_sold && (
                  <span className="bg-red-500/80 text-white text-[9px] px-2 py-1 uppercase tracking-widest backdrop-blur-sm">Продано</span>
                )}
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-sm font-medium mb-1 truncate">{art.title[lang]}</h3>
              <p className="text-[11px] text-gray-400 uppercase tracking-widest truncate">{art.medium[lang]}</p>
              <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center">
                <span className="text-sm font-light">{art.price} €</span>
                <div className="flex gap-3">
                  <button 
                    onClick={() => updateArtwork(art.id, { visible: !art.visible })}
                    className={`text-sm ${art.visible ? 'text-gray-400 hover:text-primary' : 'text-primary'}`}
                    title={art.visible ? 'Скрыть с сайта' : 'Показать на сайте'}
                  >
                    <SafeIcon icon={art.visible ? FiEye : FiEyeOff} />
                  </button>
                  <button 
                    onClick={() => updateArtwork(art.id, { featured: !art.featured })}
                    className={`text-sm ${art.featured ? 'text-primary' : 'text-gray-400 hover:text-primary'}`}
                    title={art.featured ? 'Убрать из избранного' : 'В избранное'}
                  >
                    <SafeIcon icon={FiStar} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <ArtworkModal 
          art={editingArt} 
          onClose={() => setIsModalOpen(false)} 
          onSave={handleSave} 
        />
      )}
    </div>
  );
};

export default AdminGalleryTab;