import React from 'react';
import { motion } from 'framer-motion';
import { formatArtworkSize } from '../data/mockData';
import { useLanguage } from '../i18n/LanguageContext';
import { useArtworks } from '../context/ArtworksContext';

const ArtworkCard = ({ art, index, onClick }) => {
  const { lang, t } = useLanguage();
  const { profile } = useArtworks();
  
  const mainImage = art.images && art.images.length > 0 ? art.images[0] : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: (index % 5) * 0.05 }}
      className="break-inside-avoid group cursor-pointer mb-8 md:mb-12"
      onClick={onClick}
    >
      <div className="overflow-hidden bg-gray-50 border border-gray-100 relative">
        <img 
          src={mainImage} 
          alt={art.title[lang]} 
          loading="lazy"
          className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.03]" 
        />
        {art.is_sold && (
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] uppercase tracking-widest text-primary font-medium border border-gray-100">
            {t('sold')}
          </div>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500"></div>
      </div>
      
      <div className="mt-5 flex flex-col space-y-1">
        <h3 className="text-[14px] font-medium text-primary tracking-tight transition-colors group-hover:text-gray-500">
          {art.title[lang]}
        </h3>
        <div className="flex justify-between items-baseline">
          <p className="text-[12.5px] text-secondary font-light">
            {art.medium[lang]} • {formatArtworkSize(art.width_cm, art.height_cm, profile.preferred_unit)}
          </p>
          {art.price > 0 && !art.is_sold && (
            <span className="text-[12px] font-medium text-primary">${art.price}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ArtworkCard;