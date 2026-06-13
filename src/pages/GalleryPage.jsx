import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import { useArtworks } from '../context/ArtworksContext';
import ArtworkCard from '../common/ArtworkCard';
import Lightbox from '../common/Lightbox';

const GalleryPage = () => {
  const { lang, t } = useLanguage();
  const { artworks } = useArtworks();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMedium, setSelectedMedium] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [direction, setDirection] = useState(0);

  const visibleArtworks = artworks.filter(a => a.visible);
  
  // Уникальные техники для селекта
  const mediums = useMemo(() => {
    const set = new Set(visibleArtworks.map(a => a.medium[lang]));
    return Array.from(set);
  }, [visibleArtworks, lang]);

  const filteredArtworks = visibleArtworks.filter(art => {
    const matchesSearch = art.title[lang].toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMedium = selectedMedium ? art.medium[lang] === selectedMedium : true;
    return matchesSearch && matchesMedium;
  });

  const openLightbox = (index) => { setDirection(0); setSelectedIndex(index); };

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-[1400px] mx-auto min-h-screen">
      <div className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-gray-100 pb-6">
        <h1 className="text-3xl lg:text-4xl font-light tracking-wide">{t('all_works')}</h1>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <input 
            type="text" 
            placeholder={t('search_placeholder')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-none bg-gray-50 text-sm focus:outline-none focus:border-gray-400 min-w-[200px]"
          />
          <select 
            value={selectedMedium} 
            onChange={(e) => setSelectedMedium(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-none bg-gray-50 text-sm focus:outline-none focus:border-gray-400 cursor-pointer"
          >
            <option value="">{t('all_mediums')}</option>
            {mediums.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>
      </div>

      {filteredArtworks.length > 0 ? (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 md:gap-12">
          {filteredArtworks.map((art, index) => (
            <ArtworkCard key={art.id} art={art} index={index} onClick={() => openLightbox(index)} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center text-gray-400 font-light">Ничего не найдено / Nothing found</div>
      )}

      <Lightbox 
        items={filteredArtworks} 
        selectedIndex={selectedIndex} 
        setSelectedIndex={setSelectedIndex} 
        direction={direction} 
        setDirection={setDirection} 
      />
    </div>
  );
};

export default GalleryPage;