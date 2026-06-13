import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { useArtworks } from '../context/ArtworksContext';
import ArtworkCard from '../common/ArtworkCard';
import Lightbox from '../common/Lightbox';

const Home = () => {
  const { lang, t } = useLanguage();
  const { artworks, profile, exhibitions } = useArtworks();
  const [randomWorks, setRandomWorks] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [direction, setDirection] = useState(0);

  const visibleArtworks = useMemo(() => artworks.filter(a => a.visible), [artworks]);

  useEffect(() => {
    const shuffled = [...visibleArtworks].sort(() => 0.5 - Math.random());
    setRandomWorks(shuffled.slice(0, profile.settings.homeArtworkCount));
  }, [visibleArtworks, profile.settings.homeArtworkCount]);

  const openLightbox = (index) => {
    setDirection(0);
    setSelectedIndex(index);
  };

  const ListSection = ({ title, items }) => {
    if (!items || items.length === 0) return null;
    return (
      <div className="mb-16">
        <h3 className="text-[13px] uppercase tracking-[0.15em] font-medium mb-8 text-secondary border-b border-gray-100 pb-4">
          {title}
        </h3>
        <div className="flex flex-col gap-6">
          {items.map((item, index) => (
            <div key={index} className="flex flex-col sm:flex-row sm:gap-8 items-start group">
              <span className="text-[14px] text-gray-400 sm:w-20 shrink-0 mb-1 sm:mb-0">{item.year}</span>
              <div className="flex flex-col">
                <span className="text-[14.5px] text-primary group-hover:text-gray-600 transition-colors">{item.title[lang]}</span>
                {item.location && <span className="text-[13.5px] text-secondary font-light mt-1">{item.location[lang]}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const categorizedExh = useMemo(() => {
    return {
      solo: exhibitions.filter(e => e.event_type === 'solo'),
      group: exhibitions.filter(e => e.event_type === 'group'),
      award: exhibitions.filter(e => e.event_type === 'award'),
      publication: exhibitions.filter(e => e.event_type === 'publication'),
    };
  }, [exhibitions]);

  return (
    <div className="pt-32">
      {/* 1. ГАЛЕРЕЯ (Сверху) */}
      <section className="px-6 md:px-12 max-w-[1400px] mx-auto mb-24">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 md:gap-12">
          {randomWorks.map((art, index) => (
            <ArtworkCard key={art.id} art={art} index={index} onClick={() => openLightbox(index)} />
          ))}
        </div>
        <div className="mt-16 flex justify-center">
          <Link 
            to="/gallery" 
            className="inline-block border border-gray-200 px-10 py-3.5 text-[12px] font-medium tracking-[0.2em] uppercase hover:bg-primary hover:text-white transition-all duration-300"
          >
            {t('view_all')}
          </Link>
        </div>
      </section>

      {/* 2. БИО И ВЫСТАВКИ */}
      <section id="about" className="px-6 md:px-12 py-24 md:py-32 bg-white border-t border-gray-100 overflow-visible">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
            
            {/* ЛЕВАЯ КОЛОНКА (Sticky) */}
            <div className="lg:col-span-5 lg:sticky lg:top-32">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="flex flex-col gap-10"
              >
                <div>
                  <h2 className="text-3xl lg:text-4xl font-light mb-8 lg:mb-10 tracking-tight">
                    {profile.full_name[lang]}
                  </h2>
                  <div className="text-[14.5px] text-secondary leading-relaxed font-light space-y-6 max-w-md whitespace-pre-line">
                    {profile.bio[lang]}
                  </div>
                </div>
                <div className="overflow-hidden bg-gray-50 shadow-sm aspect-[4/5]">
                  <img 
                    src={profile.profile_image} 
                    alt={profile.full_name[lang]} 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" 
                  />
                </div>
              </motion.div>
            </div>
            
            {/* ПРАВАЯ КОЛОНКА (Scrolling) */}
            <div className="lg:col-span-7 pt-4 lg:pt-2">
              {/* ЦИТАТА В ПРАВОЙ КОЛОНКЕ (Над выставками) */}
              {profile.quote[lang] && (
                <div className="mb-20 text-left border-l-2 border-gray-100 pl-8 py-2">
                  <h2 className="text-lg md:text-xl font-light leading-relaxed tracking-wide text-[#444] italic">
                    {profile.quote[lang]}
                  </h2>
                </div>
              )}

              {profile.settings.show_exhibitions && (
                <div className="space-y-4">
                  <ListSection title={t('personal_exh')} items={categorizedExh.solo} />
                  <ListSection title={t('group_exh')} items={categorizedExh.group} />
                  <ListSection title={t('awards')} items={categorizedExh.award} />
                  <ListSection title={t('publications')} items={categorizedExh.publication} />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Lightbox items={randomWorks} selectedIndex={selectedIndex} setSelectedIndex={setSelectedIndex} direction={direction} setDirection={setDirection} />
    </div>
  );
};

export default Home;