import React, { useEffect, useCallback, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SafeIcon from './SafeIcon';
import * as FiIcons from 'react-icons/fi';
import { formatArtworkSize } from '../data/mockData';
import { useLanguage } from '../i18n/LanguageContext';
import { useArtworks } from '../context/ArtworksContext';

const { FiX, FiChevronLeft, FiChevronRight } = FiIcons;

const Lightbox = ({ items, selectedIndex, setSelectedIndex, direction, setDirection }) => {
  const { lang, t } = useLanguage();
  const { profile } = useArtworks();
  const [internalImgIndex, setInternalImgIndex] = useState(0);

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
    setInternalImgIndex(0);
  }, [setSelectedIndex]);

  const showNext = useCallback(() => {
    setDirection(1);
    setInternalImgIndex(0);
    setSelectedIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  }, [items.length, setDirection, setSelectedIndex]);

  const showPrev = useCallback(() => {
    setDirection(-1);
    setInternalImgIndex(0);
    setSelectedIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  }, [items.length, setDirection, setSelectedIndex]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, showNext, showPrev, closeLightbox]);

  useEffect(() => {
    document.body.style.overflow = selectedIndex !== null ? 'hidden' : 'unset';
  }, [selectedIndex]);

  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchEndX.current = e.targetTouches[0].clientX;
  };
  const handleTouchMove = (e) => { touchEndX.current = e.targetTouches[0].clientX; };
  const handleTouchEnd = () => {
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) showNext();
    else if (distance < -50) showPrev();
  };

  const handleTap = (e) => {
    e.stopPropagation();
    if (Math.abs(touchStartX.current - touchEndX.current) > 10) return;
    e.clientX > window.innerWidth / 2 ? showNext() : showPrev();
  };

  const variants = {
    enter: (dir) => ({ opacity: 0, x: dir === 0 ? 0 : (dir > 0 ? 50 : -50), scale: 0.95 }),
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (dir) => ({ opacity: 0, x: dir === 0 ? 0 : (dir > 0 ? -50 : 50), scale: 0.95 })
  };

  if (selectedIndex === null || !items[selectedIndex]) return null;

  const art = items[selectedIndex];
  const currentImage = art.images[internalImgIndex] || art.images[0];

  return (
    <AnimatePresence custom={direction}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm"
      >
        <div className="absolute inset-0 cursor-pointer" onClick={closeLightbox}></div>

        <button onClick={closeLightbox} className="absolute top-6 right-6 z-10 p-2 text-white/40 hover:text-white transition-colors">
          <SafeIcon icon={FiX} className="w-8 h-8 md:w-10 md:h-10" />
        </button>

        <button onClick={(e) => { e.stopPropagation(); showPrev(); }} className="absolute left-6 z-10 p-3 text-white/20 hover:text-white hidden sm:block">
          <SafeIcon icon={FiChevronLeft} className="w-12 h-12" />
        </button>

        <button onClick={(e) => { e.stopPropagation(); showNext(); }} className="absolute right-6 z-10 p-3 text-white/20 hover:text-white hidden sm:block">
          <SafeIcon icon={FiChevronRight} className="w-12 h-12" />
        </button>

        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center pointer-events-none overflow-hidden pb-12">
          <motion.div
            key={`${selectedIndex}-${internalImgIndex}`}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ opacity: { duration: 0.3 }, x: { type: "spring", stiffness: 300, damping: 30 } }}
            className="max-w-[90vw] max-h-[75vh] flex flex-col items-center pointer-events-auto cursor-pointer"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onClick={handleTap}
          >
            <img src={currentImage} alt={art.title[lang]} draggable="false" className="max-h-[65vh] w-auto max-w-full object-contain select-none shadow-2xl" />
            
            <div className="mt-6 text-center text-white">
              <h3 className="text-lg font-light tracking-widest uppercase mb-1">{art.title[lang]}</h3>
              <p className="text-xs text-white/60 font-light tracking-wide italic">
                {art.medium[lang]} • {formatArtworkSize(art.width_cm, art.height_cm, profile.preferred_unit)}
              </p>
              {art.is_sold && (
                <div className="mt-3 text-[10px] uppercase tracking-widest border border-white/30 px-3 py-1.5 inline-block">
                  {t('sold')}
                </div>
              )}
            </div>
          </motion.div>

          {/* Thumbnails for multiple images */}
          {art.images && art.images.length > 1 && (
            <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-3 pointer-events-auto">
              {art.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={(e) => { e.stopPropagation(); setInternalImgIndex(idx); }}
                  className={`w-12 h-12 border-2 transition-all overflow-hidden ${internalImgIndex === idx ? 'border-white opacity-100' : 'border-transparent opacity-40 hover:opacity-100'}`}
                >
                  <img src={img} alt="Thumb" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Lightbox;